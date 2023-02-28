import os
import wordcloud
import numpy as np
from matplotlib import pyplot as plt
import seaborn as sns
import pandas as pd
from PIL import Image
import base64
from datetime import datetime
from collections import Counter

# To handle the runtime error that comes up between subsequent requests(main thread is not in main loop)
plt.switch_backend("agg")

# path to other image shapes
OTHER_WORDCLOUD_IMAGES = [
    {"shape": "person", "path": "../../static/person.png"},
    {"shape": "heart", "path": "../../static/heart.png"},
    # {"shape": "apple", "path": "../../static/apple.png"},
    {"shape": "bulb", "path": "../../static/bulb.png"},
    {"shape": "star", "path": "../../static/star.png"},
    # {"shape": "bird", "path": "../../static/bird.png"},
    # {"shape": "chat", "path": "../../static/chat.png"},
    {"shape": "nigeria", "path": "../../static/nigeria.png"},
    # {"shape": "moon", "path": "../../static/moon.png"},
    # {"shape": "checkmark", "path": "../../static/checkmark.png"},
]


def _calculate_frequencies(file_contents, analytic_type, external_list_of_words_to_ignore,
                           single_wordcloud_to_be_generated=False):
    """Function to get the frequencies of words in a string."""

    def extract_dict_of_words_frequency(split_seperator, contents=file_contents):
        # List of punctuations and common words used to process text
        punctuations = r'''! ( ) - [ ] { } ; : ' " \ , < > . / ? @ # $ % ^ & * _ ~ | \n , ●'''
        words_to_ignore = ["the", "a", "to", "if", "is", "it", "of", "and", "or", "an", "as", "i", "me", "my", "we",
                           "our",
                           "ours", "you", "your", "yours", "he", "she", "him", "his", "her", "hers", "its", "they",
                           "them",
                           "their", "what", "which", "who", "whom", "this", "that", "am", "are", "was", "were", "be",
                           "been", "being", "have", "has", "had", "do", "does", "did", "but", "at", "by", "with",
                           "from",
                           "here", "when", "where", "how", "all", "any", "both", "each", "few", "more", "some", "such",
                           "no", "nor", "too", "very", "can", "will", "just", "NaN", ""]
        output_freq_dict = {}

        for word in contents.split(split_seperator):
            if word in punctuations.split() or word in words_to_ignore or word.lower() in words_to_ignore or word in \
                    external_list_of_words_to_ignore or word == '\n' or word == '\n●':
                pass
            else:
                try:
                    print('time', datetime.strptime(word, "%d-%m-%y"))
                except ValueError:
                    try:
                        print('time', datetime.strptime(word, "%d/%m/%y"))
                    except ValueError:
                        if word in output_freq_dict:
                            output_freq_dict[word] += 1
                        else:
                            output_freq_dict[word] = 0
                    else:
                        pass
                else:
                    pass

        return output_freq_dict

    # wordcloud
    if analytic_type == "wordcloud":
        mask = np.array(Image.open(os.path.join(os.path.dirname(__file__), "../../static/mask.png")))
        cloud = wordcloud.WordCloud(background_color="white", max_words=1000, mask=mask)
        dict_of_word_count = extract_dict_of_words_frequency("\n")

        # other image shapes
        other_clouds, other_cloud_arrays = [], []

        if not single_wordcloud_to_be_generated:
            for image in OTHER_WORDCLOUD_IMAGES:
                image_mask = np.array(Image.open(os.path.join(os.path.dirname(__file__), image["path"])))
                image_cloud = wordcloud.WordCloud(background_color="white", max_words=1000, mask=image_mask)
                other_clouds.append(image_cloud)

        try:
            cloud.generate_from_frequencies(dict_of_word_count)
            if not single_wordcloud_to_be_generated:
                other_cloud_arrays = [cloud_.generate_from_frequencies(dict_of_word_count).to_array() for cloud_ in
                                      other_clouds]

        # in case there are no words that repeat themselves
        except ZeroDivisionError:
            return np.zeros((2, 2)), [np.zeros((2, 2))]

        # in case of a file with a lot of words
        except ValueError:
            counter = Counter(dict_of_word_count)
            most_common_words = dict(counter.most_common(30))

            try:
                cloud.generate_from_frequencies(most_common_words)
                if not single_wordcloud_to_be_generated:
                    other_cloud_arrays = [cloud_.generate_from_frequencies(most_common_words).to_array() for cloud_ in
                                          other_clouds]
            except ValueError:
                return np.zeros((2, 2)), [np.zeros((2, 2))]
            else:
                return cloud.to_array(), other_cloud_arrays

        else:
            return cloud.to_array(), other_cloud_arrays

    # heatmap
    if analytic_type == "heatmap":
        file_contents_split_by_space = file_contents.split(" ")

        if len(file_contents_split_by_space) > 1:
            # contents from an uploaded file
            dict_of_word_count = extract_dict_of_words_frequency("\n", contents="\n".join(file_contents_split_by_space))
        else:
            # contents formatted properly and sent from frontend
            dict_of_word_count = extract_dict_of_words_frequency("\n")

        df = pd.Series(dict_of_word_count).to_frame('count')
        df = df.sort_values(by="count", ascending=False)

        # getting the first 10 rows in case of a large dataset(the heatmap for large datasets come out distorted)
        return df.head(10).transpose().transpose()


def _generate_image_bytes_array(image_path):
    """Function to generate a bytes array of an image"""
    with open(image_path, mode="rb") as image:
        contents = image.read()
        encoded_str = base64.b64encode(contents)

    return encoded_str.decode("utf-8")


def generate_wordcloud(file_contents, img_name, excluded_words, single_wordcloud=False):
    """Function to generate the wordcloud image"""
    myimage, other_images = _calculate_frequencies(file_contents, "wordcloud", excluded_words,
                                                   single_wordcloud_to_be_generated=single_wordcloud)

    fig, ax = plt.subplots()

    new_img = ax.imshow(myimage, interpolation='nearest')
    ax.axis('off')
    fig.savefig(img_name + ".png", dpi=300)

    output_image_bytes_arr = [
        {"image": _generate_image_bytes_array(image_path=f"{img_name}.png"), "path": f"{img_name}.png",
         "shape": "default"}]

    if single_wordcloud:
        plt.close(fig)

        return output_image_bytes_arr

    for index, img in enumerate(other_images):
        ax.imshow(img, interpolation='nearest')
        ax.axis('off')
        fig.savefig(f"{img_name}{str(index)}.png", dpi=300)

        output_image_bytes_arr.append(
            {"image": _generate_image_bytes_array(image_path=f"{img_name}{str(index)}.png"),
             "path": f"{img_name}{str(index)}.png", "shape": OTHER_WORDCLOUD_IMAGES[index]["shape"]})

    plt.close(fig)

    return output_image_bytes_arr


def generate_heatmap(file_contents, img_name, excluded_words):
    """Function to generate the heatmap image"""
    myimage = _calculate_frequencies(file_contents, "heatmap", excluded_words)

    # creating a new plt reference
    fig, ax = plt.subplots()
    new_image = sns.heatmap(myimage, xticklabels=2, cmap="YlGnBu", annot=True, ax=ax)
    fig.savefig(img_name, bbox_inches="tight", dpi=300)
    plt.close(fig)

    return _generate_image_bytes_array(image_path=img_name)
