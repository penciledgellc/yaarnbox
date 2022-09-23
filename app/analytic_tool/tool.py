import os
import wordcloud
import numpy as np
from matplotlib import pyplot as plt
import seaborn as sns
import pandas as pd
from PIL import Image
import base64

# To handle the runtime error that comes up between subsequent requests(main thread is not in main loop)
plt.switch_backend("agg")


def _calculate_frequencies(file_contents, analytic_type, external_list_of_words_to_ignore):
    """Function to get the frequencies of words in a string."""
    # List of punctuations and commmon words used to process text
    punctuations = r'''!()-[]{};:'"\,<>./?@#$%^&*_~\n'''
    words_to_ignore = ["the", "a", "to", "if", "is", "it", "of", "and", "or", "an", "as", "i", "me", "my", "we", "our",
                       "ours", "you", "your", "yours", "he", "she", "him", "his", "her", "hers", "its", "they", "them",
                       "their", "what", "which", "who", "whom", "this", "that", "am", "are", "was", "were", "be",
                       "been", "being", "have", "has", "had", "do", "does", "did", "but", "at", "by", "with", "from",
                       "here", "when", "where", "how", "all", "any", "both", "each", "few", "more", "some", "such",
                       "no", "nor", "too", "very", "can", "will", "just"]
    dict_of_word_count = {}

    for word in file_contents.split(" "):
        if word in punctuations.split() or word in words_to_ignore or word in external_list_of_words_to_ignore:
            pass
        else:
            if word in dict_of_word_count:
                dict_of_word_count[word] += 1
            else:
                dict_of_word_count[word] = 0

    # wordcloud
    if analytic_type == "wordcloud":
        mask = np.array(Image.open(os.path.join(os.path.dirname(__file__), "../../static/mask.png")))
        cloud = wordcloud.WordCloud(background_color="white", mask=mask)
        try:
            cloud.generate_from_frequencies(dict_of_word_count)
        except ZeroDivisionError:
            return np.zeros((2, 2))
        else:
            return cloud.to_array()

    # heatmap
    if analytic_type == "heatmap":
        df = pd.Series(dict_of_word_count).to_frame('count')
        df = df.sort_values(by="count", ascending=False)

        # getting the first 50 rows in case of a large dataset(the heatmap for large datasets come out distorted)
        return df.head(30).transpose()


def _generate_image_bytes_array(image_path):
    """Function to generate a bytes array of an image"""
    with open(image_path, mode="rb") as image:
        contents = image.read()
        encoded_str = base64.b64encode(contents)

    return encoded_str.decode("utf-8")


def generate_wordcloud(file_contents, img_name, excluded_words):
    """Function to generate the wordcloud image"""
    myimage = _calculate_frequencies(file_contents, "wordcloud", excluded_words)

    fig, ax = plt.subplots()

    new_img = ax.imshow(myimage, interpolation='nearest')
    ax.axis('off')
    fig.savefig(img_name, dpi=300)
    plt.close(fig)

    return _generate_image_bytes_array(image_path=img_name)


def generate_heatmap(file_contents, img_name, excluded_words):
    """Function to generate the heatmap image"""
    myimage = _calculate_frequencies(file_contents, "heatmap", excluded_words)

    # creating a new plt reference
    fig, ax = plt.subplots()
    new_image = sns.heatmap(myimage, xticklabels=2, cmap="YlGnBu", annot=True)
    fig.savefig(img_name, bbox_inches="tight", dpi=300)
    plt.close(fig)

    return _generate_image_bytes_array(image_path=img_name)
