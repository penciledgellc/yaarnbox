import json
import os
from flask import Blueprint, jsonify, request
from app.analytic_tool import tool, insights_tool
import pdfplumber
import pandas as pd

analytics_blueprint = Blueprint("analytics_blueprint", __name__)


def delete_files(files):
    """Function to delete files from system."""
    for file in files:
        os.remove(file)


ANALYTICS_WITHOUT_FILE_INPUT = ["generate-correlation-data", "generate-regression-data",
                                "generate-cross-tabulation-data", "generate-conjoint-insight", "generate-cluster",
                                "generate-max-difference-insight", "generate-descriptive-data",
                                "generate-correspondence-insight", "generate-turf-insight"]


@analytics_blueprint.route("/<selection>", methods=["POST"])
def analyze(selection):
    uploaded_file, non_file_type_analysis, passed_data = None, False, []

    try:
        if selection in ANALYTICS_WITHOUT_FILE_INPUT:
            # checking that 'data' was passed in the request
            # ======== FOR POSTMAN, uncomment below line and comment out the line after below line ====
            # passed_data = request.form.getlist("data")
            passed_data = request.form.getlist("data[]")
            non_file_type_analysis = True

            if len(passed_data) == 0:
                return jsonify({"message": "a 'data' list is required"}), 400
        else:
            # checking that a 'file' key is present in the request
            uploaded_file = request.files['file']
    except KeyError:
        # no 'file' key present
        return jsonify({"message": "'file' required"}), 400
    else:
        if non_file_type_analysis:
            try:
                parsed_data_list = [json.loads(data) for data in passed_data]
                # print("parsed list->>", parsed_data_list)

                # looping through each answer and creating a new key-value(question-answer) pair
                data_to_process = [{data["question"]: answer} for data in parsed_data_list for answer in
                                   data["answers"]]
                # print("to process ->>", data_to_process)
            except json.JSONDecodeError:
                return jsonify({"message": 'Please check that you are only using double-quotes(") in your data.'}), 400
            else:
                # to perform a correlation or regression analysis
                if selection == "generate-correlation-data" or selection == "generate-regression-data":
                    first_col, other_cols = request.form.get("col_to_analyze"), request.form.getlist("other_columns[]")
                    if first_col is None:
                        return jsonify({"message": "'col_to_analyze' is required."}), 400
                    if len(other_cols) == 0:
                        return jsonify({"message": "'other_columns' list is required."}), 400

                    if selection == "generate-correlation-data":
                        new_correlation_data, row_data = insights_tool.generate_correlation(data_to_process, first_col,
                                                                                            other_cols)

                        # returning the table data
                        return jsonify({"table_data": new_correlation_data, "rows_name_data": row_data}), 200

                    new_regression_data, row_data = insights_tool.generate_linear_regression(data_to_process, first_col,
                                                                                             other_cols)

                    # returning the image as a bytes array together with the tabular data
                    return jsonify({"table_data": new_regression_data, "rows_name_data": row_data}), 200

                # to perform a cross-tabulation analysis
                if selection == "generate-cross-tabulation-data":
                    first_col, other_columns = request.form.get("col_to_analyze"), request.form.getlist(
                        "other_columns[]")
                    if first_col is None:
                        return jsonify({"message": "'col_to_analyze' is required."}), 400
                    if len(other_columns) == 0:
                        return jsonify({"message": "'other_columns' list is required."}), 400
                    # generating a table showing the relationship between the data passed
                    new_cross_tabulation_data, row_data = insights_tool.generate_cross_tabulation_insight(
                        data_to_process,
                        first_col,
                        other_columns)

                    # returning the table data
                    return jsonify({"table_data": new_cross_tabulation_data, "rows_name_data": row_data}), 200

                # to get the descriptive statistics
                if selection == "generate-descriptive-data":
                    col_to_analyze = request.form.get("col_to_analyze")
                    if col_to_analyze is None:
                        return jsonify({"message": "'col_to_analyze' is required."}), 400
                    # generating a table showing the descriptive statistics
                    new_statistics_data, row_data = insights_tool.generate_descriptive_statistics(data_to_process,
                                                                                                  col_to_analyze)

                    # returning the table data
                    return jsonify({"table_data": new_statistics_data, "rows_name_data": row_data})

                # to perform a cluster analysis
                if selection == "generate-cluster":
                    col_to_analyze = request.form.get("column_to_analyze")
                    if col_to_analyze is None:
                        return jsonify({"message": "'column_to_analyze' is required."}), 400

                    # generating a new image showing the relationship between the data passed
                    new_image_name = "cluster.png"
                    new_cluster_image = insights_tool.generate_cluster_insight(data_to_process, new_image_name,
                                                                               col_to_analyze)

                    # deleting the new image generated
                    delete_files([new_image_name])

                    # returning the image as a bytes array
                    return jsonify({"image": new_cluster_image}), 200

                # to perform a conjoint analysis
                if selection == "generate-conjoint-insight":
                    col_to_analyze, other_columns = request.form.get("col_to_analyze"), request.form.getlist(
                        "other_columns[]")
                    if col_to_analyze is None:
                        return jsonify({"message": "'col_to_analyze' is required."}), 400

                    # generating a new image showing the relationship between the data passed
                    new_image_name = "conjoint.png"
                    new_conjoint_image = insights_tool.generate_conjoint_insight(data_to_process, new_image_name,
                                                                                 col_to_analyze, other_columns)

                    # deleting the new image generated
                    delete_files([new_image_name])

                    # returning the image as a bytes array
                    return jsonify({"image": new_conjoint_image}), 200

                # to perform a max-difference analysis
                if selection == "generate-max-difference-insight":
                    col_to_analyze = request.form.get("column_to_analyze")
                    if col_to_analyze is None:
                        return jsonify({"message": "'column_to_analyze' is required."}), 400

                    # generating a new image showing the relationship between the data passed
                    new_image_name = "max-difference.png"
                    new_max_diff_image = insights_tool.generate_max_difference_insight(data_to_process, new_image_name,
                                                                                       col_to_analyze)

                    # deleting the new image generated
                    delete_files([new_image_name])

                    # returning the image as a bytes array
                    return jsonify({"image": new_max_diff_image}), 200

                # to perform a correspondence analysis
                if selection == "generate-correspondence-insight":
                    return jsonify({"message": "in progress"})

                # to perform a TURF(Total un-duplicated reach and frequency analysis) analysis
                if selection == "generate-turf-insight":
                    return jsonify({"message": "in progress"})

        else:
            # removing spaces if any in the filename
            uploaded_file.filename = uploaded_file.filename.replace(" ", "_")

            # no file was uploaded
            if uploaded_file == "" or uploaded_file.filename == "":
                return jsonify({"message": "Please upload a file"}), 400

            # checking if it is a blob
            if uploaded_file.filename == 'blob' and uploaded_file.content_type != "text/plain":
                return jsonify({"message": "Only 'text/plain' blob types are allowed"}), 400

            allowed_file_types = ["txt", "xlsx", "pdf", "csv", "sav"]

            # checking the file is part of the allowed file types
            if uploaded_file.filename != "blob" and uploaded_file.filename.split(".")[
                1].lower() not in allowed_file_types:
                return jsonify({"message": "Only '.txt', '.xlsx', '.csv', '.sav' and '.pdf' files are allowed"}), 400

            # saving the file before proceeding
            uploaded_file.save(uploaded_file.filename)

            new_text_file = None

            # reading the contents of the uploaded file
            if uploaded_file.filename.split(".")[1].lower() == "pdf":
                with pdfplumber.open(uploaded_file.filename) as file:
                    list_of_pages, contents = file.pages, ""

                    for page in range(len(list_of_pages)):
                        contents += list_of_pages[page].extract_text()

            elif uploaded_file.filename.split(".")[1].lower() == "xlsx":
                new_text_file = "new-text-file.txt"

                with open(new_text_file, mode="w") as file_1:
                    pd.read_excel(uploaded_file.filename, index_col=None, header=None).to_string(file_1, index=False)

                with open(new_text_file, mode="r") as file:
                    contents = file.read()

            elif uploaded_file.filename.split(".")[1].lower() == "csv":
                new_text_file = "new-text-file.txt"

                with open(new_text_file, mode="w") as file_1:
                    pd.read_csv(uploaded_file.filename, index_col=None, header=None).to_string(file_1, index=False)

                with open(new_text_file, mode="r") as file:
                    contents = file.read()

            elif uploaded_file.filename.split(".")[1].lower() == "sav":
                new_text_file = "new-text-file.txt"

                with open(new_text_file, mode="w") as input_file:
                    pd.read_spss(uploaded_file.filename).to_string(input_file)

                with open(new_text_file, mode="r") as file:
                    contents = file.read()

            else:
                with open(uploaded_file.filename, mode="r") as file:
                    contents = file.read()

            # getting a list of words from the request body to be excluded from the analysis
            words_to_be_excluded = request.form.getlist("ignored_words[]")

            # single wordcloud image needed
            single_wordcloud_needed = False
            if request.form.get("single_wordcloud_image") is not None:
                single_wordcloud_needed = True

            # to perform a wordcloud analysis
            if selection == "generate-wordcloud":
                # generating a new wordcloud image
                new_image_str_name = "wordcloud"
                new_wordcloud_images = tool.generate_wordcloud(contents, new_image_str_name, words_to_be_excluded,
                                                               single_wordcloud=single_wordcloud_needed)

                new_images_to_delete = []
                for image in new_wordcloud_images:
                    new_images_to_delete.append(image["path"])
                    del image["path"]

                # deleting the file passed as well as the new images generated
                delete_files([uploaded_file.filename, *new_images_to_delete])

                if new_text_file is not None:
                    delete_files([new_text_file])

                # returning the images as a list of bytes array
                return jsonify({"images": new_wordcloud_images}), 200

            # to perform a heatmap analysis
            if selection == "generate-heatmap":
                # generating a new heatmap image
                new_image_name = "heatmap.png"
                new_heatmap_image = tool.generate_heatmap(contents, new_image_name, words_to_be_excluded)

                # deleting the file passed as well as the new image generated
                delete_files([uploaded_file.filename, new_image_name])

                if new_text_file is not None:
                    delete_files([new_text_file])

                # returning the image as a bytes array
                return jsonify({"image": new_heatmap_image}), 200

            # deleting the file passed
            delete_files([uploaded_file.filename])

            if new_text_file is not None:
                delete_files([new_text_file])

        # return a message for an invalid 'selection'
        return jsonify({"message": f"{selection} not available"}), 404
