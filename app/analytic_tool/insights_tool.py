import pandas as pd
from matplotlib import pyplot as plt
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import MinMaxScaler
from sklearn.linear_model import LinearRegression
import statsmodels.api as sm
from sklearn.cluster import KMeans
from app.analytic_tool.tool import _generate_image_bytes_array
from scipy import stats

# To handle the runtime error that comes up between subsequent requests(main thread is not in main loop)
plt.switch_backend("agg")


def _convert_string_values_in_df_to_int(input_df):
    output_df = pd.DataFrame([])

    for input_col in input_df:
        if input_df[input_col].dtype != "float64":
            # print("col ->", input_col)
            start_numeric_val, numeric_val_dict = 1, {}

            for val in set(list(input_df[input_col])):
                numeric_val_dict[val] = start_numeric_val
                start_numeric_val += 1

            output_df[input_col] = [numeric_val_dict[str_val] for str_val in list(input_df[input_col])]
        else:
            output_df[input_col] = input_df[input_col]

    return output_df


def _get_data_insight(data, analytic_type, **kwargs):
    df = pd.DataFrame(data)

    # removing NaN values without deleting the entry
    clean_df = df.apply(lambda x_: pd.Series(x_.dropna().values))
    clean_df.fillna("")
    df = clean_df

    # changing the datatype of the columns that have integers to its proper datatype
    for col in df:
        try:
            integer_column = df[col].astype('float64')
        except ValueError:
            pass
        else:
            df[col] = integer_column

    # cross-tabulation or descriptive statistics analysis
    if analytic_type == "cross-tabulation" or analytic_type == "descriptive-statistics":
        return df

    # correlation
    if analytic_type == "correlation":
        clean_df = _convert_string_values_in_df_to_int(df)

        # getting the dependent variable and independent variables
        passed_dependent_variable, passed_independent_variables = kwargs.get("dependent_variable"), kwargs.get(
            "independent_variables")

        # creating a new correlation dataframe
        corr_df = pd.DataFrame(columns=["r_squared", "p_value"])

        for col in clean_df:
            if col not in passed_independent_variables and col != passed_dependent_variable:
                clean_df.drop(col, inplace=True, axis=1)

        for col in clean_df:
            # getting numeric columns which is all actually because the non-numeric data has already been sanitized
            if pd.api.types.is_numeric_dtype(clean_df[col]) and col != passed_dependent_variable:
                # r_squared, p value using pearson correlation
                r_squared, p_value = stats.pearsonr(clean_df[passed_dependent_variable], clean_df[col])

                # adding the r and p values to the correlation dataframe
                corr_df.loc[col] = [round(r_squared, 3), round(p_value, 3)]

        # returning the correlation dataframe
        return corr_df

    # regression
    if analytic_type == "regression":
        clean_df = _convert_string_values_in_df_to_int(df)

        # getting the dependent variable and independent variables
        passed_dependent_variable, passed_independent_variables = kwargs.get("dependent_variable"), kwargs.get(
            "independent_variables")

        if passed_dependent_variable is None or passed_independent_variables is None:
            return pd.DataFrame({})

        # defining a regression dataframe
        regr_df = pd.DataFrame(columns=["slope", "y_intercept", "r_squared", "p_value", "standard_deviation"])

        for col in clean_df:
            if col not in passed_independent_variables and col != passed_dependent_variable:
                clean_df.drop(col, inplace=True, axis=1)

        for col in clean_df:
            # getting numeric columns which is all actually because the non-numeric data has already been sanitized
            if pd.api.types.is_numeric_dtype(clean_df[col]) and col != passed_dependent_variable:
                try:
                    # slope, intercept, r_squared, p value and standard deviation
                    slope, intercept, r_squared, p_value, std = stats.linregress(clean_df[passed_dependent_variable],
                                                                                 clean_df[col])
                except ValueError:
                    # in a case where all values are identical
                    slope, intercept, r_squared, p_value, std = 1, 1, 1, 1, 1

                # adding the slope, intercept, r, p and standard deviation values to the regression dataframe
                regr_df.loc[col] = [round(slope, 3), round(intercept, 3), round(r_squared, 3), round(p_value, 3),
                                    round(std, 3)]

        return regr_df

    # co-joint analysis
    if analytic_type == "co-joint-analysis":
        clean_df = _convert_string_values_in_df_to_int(df)

        # getting the dependent variable and independent variables
        passed_dependent_variable, passed_independent_variables = kwargs.get("dependent_variable"), kwargs.get(
            "independent_variables")

        if passed_dependent_variable is None:
            return [], [], 0

        # getting the list of columns in the dataframe
        independent_variables = clean_df.columns.tolist()

        # removing other variables from the list of columns in the dataframe
        independent_variables.remove(passed_dependent_variable)
        if passed_independent_variables is not None:
            for var in independent_variables:
                if var not in independent_variables:
                    independent_variables.remove(var)

        # data of independent and data of dependent
        x, y = clean_df[independent_variables], clean_df[passed_dependent_variable]

        # splitting the data into two: one for training and the other testing
        x_train, x_test, y_train, y_test = train_test_split(x, y, test_size=0.2, random_state=10)

        # transforming the data features
        scaler = MinMaxScaler()
        x_train = scaler.fit_transform(x_train)

        # fitting a regression to the features
        regression = LinearRegression()
        regression.fit(x_train, y_train)

        # adding a constant from 'statsmodel' to test dependency/relationship
        x_added_constant = sm.add_constant(x_train)
        stats_model = sm.OLS(y_train, x_added_constant)
        stats_result = stats_model.fit()

        r_squared, str_val_of_r_squared = stats_result.rsquared, str(stats_result.rsquared)
        if str_val_of_r_squared == "nan" or str_val_of_r_squared == "-inf":
            r_squared = 1
        r_squared = round(r_squared, 2)

        return y_train, stats_result.fittedvalues, r_squared

    # cluster analysis
    if analytic_type == "cluster-analysis":
        # getting the variable to analyze
        variable_to_analyze = kwargs.get("dependent_variable")

        # creating a new k-means cluster object
        k_means = KMeans(n_clusters=2, random_state=10, max_iter=300, init="k-means++")

        if variable_to_analyze is None:
            # generating an empty array to fit with the cluster object above
            empty_numpy_array = np.zeros((6, 2))
            y_means = k_means.fit_predict(empty_numpy_array)
            return empty_numpy_array, y_means, k_means

        # extracting the values of the data as a numpy array, so it can be used with the cluster object
        int_df = _convert_string_values_in_df_to_int(df)
        numpy_variable_values_list = np.array(int_df[variable_to_analyze].tolist())
        numpy_variable_values_list = numpy_variable_values_list.reshape(numpy_variable_values_list.shape[0], -1)

        y_means = k_means.fit_predict(numpy_variable_values_list)

        return numpy_variable_values_list, y_means, k_means

    # max difference analysis
    if analytic_type == "max-difference-analysis":
        # getting the variable to analyze
        variable_to_analyze = kwargs.get("dependent_variable")
        if variable_to_analyze is None:
            empty_df = pd.DataFrame([])
            return empty_df.value_counts()

        # returning a series showing the count of each unique value in the data
        return df[variable_to_analyze].value_counts()


def generate_linear_regression(data, first_column_name, other_columns):
    """Function to generate a table showing the linear regression of data"""
    data_insight = _get_data_insight(data, "regression", dependent_variable=first_column_name,
                                     independent_variables=other_columns)
    return data_insight.to_json(orient="records"), list(data_insight.index)


def generate_correlation(data, first_column_name, other_columns):
    """Function to generate a table showing the correlation of data"""
    data_insight = _get_data_insight(data, "correlation", dependent_variable=first_column_name,
                                     independent_variables=other_columns)

    return data_insight.to_json(orient="records"), list(data_insight.index)


def generate_cross_tabulation_insight(data, first_column_name, other_columns):
    """Function to generate a table showing the cross-relationship between two items/columns in a table"""
    data_insight = _get_data_insight(data, "cross-tabulation")

    # get values as number
    if len(other_columns) == 1:
        cross_tab = pd.crosstab(data_insight[first_column_name], data_insight[other_columns[0]], margins=True,
                                margins_name="Total").applymap('{:,.2f}'.format)
        cross_tab_1 = pd.crosstab(data_insight[first_column_name], data_insight[other_columns[0]],
                                  margins=True, margins_name="Total", normalize=True) * 100
        cross_tab_1 = cross_tab_1.applymap('{:,.2f}'.format)
    # get values as percent fraction
    else:
        cols = [data_insight[col] for col in other_columns]

        cross_tab = pd.crosstab(data_insight[first_column_name], columns=cols, margins=True,
                                margins_name="Total").applymap('{:,.2f}'.format)
        cross_tab_1 = pd.crosstab(data_insight[first_column_name], columns=cols, margins=True,
                                  margins_name="Total", normalize=True) * 100
        cross_tab_1 = cross_tab_1.applymap('{:,.2f}'.format)

    cross_tab_1 = cross_tab_1.astype(str).apply(lambda x: x + "%")

    # print(cross_tab)

    return [cross_tab.to_json(orient="records"), cross_tab_1.to_json(orient="records")], (list(cross_tab.index),
                                                                                          list(cross_tab_1.index))


def generate_descriptive_statistics(data, column_name):
    """Function to get a table showing the descriptive statistics(mean, median, mode, etc.) of a set of data"""
    data_for_passed_col = [data_item for data_item in data if column_name in data_item]

    data_insight = _get_data_insight(data_for_passed_col, "descriptive-statistics")
    # if there are currently no rows in the data passed
    if data_insight.empty:
        return {}, []

    # try formatting to 2 decimal places for quantitative
    try:
        # quantitative
        descriptive_stats = data_insight.describe().applymap(
            '{:,.2f}'.format)
    except ValueError:
        # qualitative
        descriptive_stats = data_insight.describe()

    return descriptive_stats.to_json(orient="records"), list(descriptive_stats.index)


def generate_conjoint_insight(data, img_name, first_column_name, other_column_names):
    """Function to get the image of the dependence of a column with other columns"""
    training_data, predicted_data, r_value = _get_data_insight(data, "co-joint-analysis",
                                                               dependent_variable=first_column_name,
                                                               independent_variables=other_column_names)

    # creating a new plt reference
    fig, ax = plt.subplots()

    ax.set_title(f"Correlation of {r_value}")
    ax.set_ylabel(first_column_name)

    ax.scatter(x=training_data, y=predicted_data, c='navy', alpha=1)

    fig.savefig(img_name, bbox_inches="tight", dpi=300)
    plt.close(fig)

    return _generate_image_bytes_array(image_path=img_name)


def generate_cluster_insight(data, img_name, column_name):
    """Function to get the image showing the cluster of a particular data column."""
    data_as_np_array, y_means_result, k_means_result = _get_data_insight(data, "cluster-analysis",
                                                                         dependent_variable=column_name)

    # creating a new plt reference
    fig, ax = plt.subplots()

    ax.scatter(data_as_np_array[y_means_result == 0, 0], data_as_np_array[y_means_result == 0, 0], s=100,
               label=f"{data_as_np_array[y_means_result == 0, 0]}")
    ax.scatter(data_as_np_array[y_means_result == 1, 0], data_as_np_array[y_means_result == 1, 0], s=100,
               label=f"{data_as_np_array[y_means_result == 1, 0]}")

    ax.scatter(k_means_result.cluster_centers_[:, 0], k_means_result.cluster_centers_[:, 0:1], s=100, label=column_name)
    ax.legend("upper right")

    fig.savefig(img_name, bbox_inches="tight", dpi=300)
    plt.close(fig)

    return _generate_image_bytes_array(image_path=img_name)


def generate_max_difference_insight(data, img_name, column_name):
    """Function to get the image showing the max-difference insight of a particular data column."""
    data_insight = _get_data_insight(data, "max-difference-analysis", dependent_variable=column_name)

    # creating a new plt reference
    fig, ax = plt.subplots()

    bar_values = [(x_val, y_val) for (x_val, y_val) in zip(data_insight.index, data_insight.values)]

    # adding a label to the top of each bar
    for val in bar_values:
        ax.annotate(
            val[0], xy=val, horizontalalignment="center", verticalalignment="bottom",
            arrowprops={"facecolor": "red", "shrink": 0.09}, rotation="vertical"
        )
    # hide the top and right borders
    ax.spines.top.set_visible(False)
    ax.spines.right.set_visible(False)

    ax.set_xticks([])
    ax.bar(data_insight.index, height=data_insight, color="green")

    fig.savefig(img_name, bbox_inches="tight", dpi=300)
    plt.close(fig)

    return _generate_image_bytes_array(image_path=img_name)
