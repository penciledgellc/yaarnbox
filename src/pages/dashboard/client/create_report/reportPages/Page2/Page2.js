import React, { useState, useEffect, useRef } from "react";
import "../../createReport.css";
import "./Page2.css";
import Select from "react-select";
import BarChart from "../../../../../../components/BarChart";
import DoughnutChart from "../../../../../../components/Doughnuts";
import CustomPolls from "../../../../../../components/Polls/Polls";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { CSVLink } from "react-csv";
import { ReportTextContent } from "../../../../../../components/ReportsFileLayout/ReportText";
import { LoadingSpinner } from "../../../../../../components/LoadingSpinner/Spinner";
import { generateAnalyticalData } from "../../../../../../services/userService";
import { ReportImageContent } from "../../../../../../components/ReportsFileLayout/ReportImage";
import { ReportJsonTableData } from "../../../../../../components/ReportsFileLayout/ReportJsonTableData";
import LineChart from "../../../../../../components/LineChart";
import AreaChart from "../../../../../../components/AreaChart";
import ScatterChart from "../../../../../../components/ScatterChart";
import RadarChart from "../../../../../../components/RadarChart";
import SunburstChart from "../../../../../../components/Charts/SunburstChart";
import BoxPlotChart from "../../../../../../components/Charts/BoxPlot";
import SurfaceChart from "../../../../../../components/Charts/SurfaceChart";
import FunnelChart from "../../../../../../components/Charts/FunnelChart";
import StockChart from "../../../../../../components/Charts/StockChart";
import WaterfallChart from "../../../../../../components/Charts/WaterfallChart";
import TreemapChart from "../../../../../../components/Charts/TreemapChart";
import TablesPlot from "../../../../../../components/Charts/TablesPlot";
import ReportFileContent from "../../../../../../components/ReportsFileLayout/ReportFileContent/ReportFileContent";

const CreateReport2 = ({ updateCreateData, updateNextRoute, chartData, title, fileUploaded, setCreateData }) => {

    const [image, setImage] = useState(null);
    const navigate = useNavigate();
    const dropdownRef = useRef(null);
    const SVG = {
        pie_chart:
        <svg width="21" height="24" viewBox="0 0 21 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.9796 12.7657H10.771L3.55224 20.5336C5.02585 21.9326 6.83474 22.8585 8.77315 23.206C10.7116 23.5535 12.7017 23.3087 14.5172 22.4994C16.3328 21.6902 17.9008 20.3489 19.043 18.6281C20.1852 16.9074 20.8557 14.8762 20.9783 12.7657H20.9796ZM2.6243 19.5337C1.32422 17.948 0.463773 16.0015 0.140817 13.9156C-0.182139 11.8297 0.0453612 9.68819 0.797442 7.73456C1.54952 5.78093 2.796 4.09361 4.3951 2.86452C5.9942 1.63543 7.88174 0.913895 9.84305 0.781982V11.7672L2.6243 19.5351V19.5337ZM11.1556 0.781982V11.3534H20.9796C20.8196 8.60607 19.7333 6.01606 17.9244 4.06961C16.1156 2.12315 13.7086 0.954122 11.1556 0.781982Z" fill="#0076F7"/>
        </svg>,
        bar_chart:
        <svg width="39" height="36" viewBox="0 0 39 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.90279 27.1622V18.0625M17.644 27.1622V12.6027M25.3851 27.1622V23.5223M17.644 5.32298H6.03221C5.00566 5.32298 4.02116 5.70646 3.29529 6.38907C2.56941 7.07168 2.16162 7.99749 2.16162 8.96284V30.8021C2.16162 31.7674 2.56941 32.6932 3.29529 33.3758C4.02116 34.0584 5.00566 34.4419 6.03221 34.4419H29.2557C30.2823 34.4419 31.2668 34.0584 31.9926 33.3758C32.7185 32.6932 33.1263 31.7674 33.1263 30.8021V19.8825M31.191 1.68311V7.14291M31.191 12.6027V7.14291M31.191 7.14291H36.9969M31.191 7.14291H25.3851" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>,
        horizontal_bars:
        <svg width="31" height="37" viewBox="0 0 31 37" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15.627 1.68311C16.8999 1.68311 18.1249 2.16863 19.0523 3.04068L27.6976 11.1706C28.7024 12.1156 29.2722 13.4337 29.2722 14.8131V29.5882C29.2722 32.3496 27.0337 34.5882 24.2722 34.5882H7.05719C4.29577 34.5882 2.05719 32.3496 2.05719 29.5882V6.6831C2.05719 3.92168 4.29577 1.68311 7.05719 1.68311H15.627Z" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16.6367 1.68311V6.73743C16.6367 9.49885 18.8753 11.7374 21.6367 11.7374H29.2723" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9.83301 27.2759V21.7917" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15.6647 27.2759V19.9636" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21.4965 27.276V18.1357" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>,
        correlation_or_regression:
        <svg width="39" height="36" viewBox="0 0 39 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.90279 27.1622V18.0625M17.644 27.1622V12.6027M25.3851 27.1622V23.5223M17.644 5.32298H6.03221C5.00566 5.32298 4.02116 5.70646 3.29529 6.38907C2.56941 7.07168 2.16162 7.99749 2.16162 8.96284V30.8021C2.16162 31.7674 2.56941 32.6932 3.29529 33.3758C4.02116 34.0584 5.00566 34.4419 6.03221 34.4419H29.2557C30.2823 34.4419 31.2668 34.0584 31.9926 33.3758C32.7185 32.6932 33.1263 31.7674 33.1263 30.8021V19.8825M31.191 1.68311V7.14291M31.191 12.6027V7.14291M31.191 7.14291H36.9969M31.191 7.14291H25.3851" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>,
        cluster_chart:
        <svg width="39" height="36" viewBox="0 0 39 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.90279 27.1622V18.0625M17.644 27.1622V12.6027M25.3851 27.1622V23.5223M17.644 5.32298H6.03221C5.00566 5.32298 4.02116 5.70646 3.29529 6.38907C2.56941 7.07168 2.16162 7.99749 2.16162 8.96284V30.8021C2.16162 31.7674 2.56941 32.6932 3.29529 33.3758C4.02116 34.0584 5.00566 34.4419 6.03221 34.4419H29.2557C30.2823 34.4419 31.2668 34.0584 31.9926 33.3758C32.7185 32.6932 33.1263 31.7674 33.1263 30.8021V19.8825M31.191 1.68311V7.14291M31.191 12.6027V7.14291M31.191 7.14291H36.9969M31.191 7.14291H25.3851" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>,
        conjoint_chart:
        <svg width="39" height="36" viewBox="0 0 39 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.90279 27.1622V18.0625M17.644 27.1622V12.6027M25.3851 27.1622V23.5223M17.644 5.32298H6.03221C5.00566 5.32298 4.02116 5.70646 3.29529 6.38907C2.56941 7.07168 2.16162 7.99749 2.16162 8.96284V30.8021C2.16162 31.7674 2.56941 32.6932 3.29529 33.3758C4.02116 34.0584 5.00566 34.4419 6.03221 34.4419H29.2557C30.2823 34.4419 31.2668 34.0584 31.9926 33.3758C32.7185 32.6932 33.1263 31.7674 33.1263 30.8021V19.8825M31.191 1.68311V7.14291M31.191 12.6027V7.14291M31.191 7.14291H36.9969M31.191 7.14291H25.3851" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>,
        max_difference_chart:
        <svg width="39" height="36" viewBox="0 0 39 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.90279 27.1622V18.0625M17.644 27.1622V12.6027M25.3851 27.1622V23.5223M17.644 5.32298H6.03221C5.00566 5.32298 4.02116 5.70646 3.29529 6.38907C2.56941 7.07168 2.16162 7.99749 2.16162 8.96284V30.8021C2.16162 31.7674 2.56941 32.6932 3.29529 33.3758C4.02116 34.0584 5.00566 34.4419 6.03221 34.4419H29.2557C30.2823 34.4419 31.2668 34.0584 31.9926 33.3758C32.7185 32.6932 33.1263 31.7674 33.1263 30.8021V19.8825M31.191 1.68311V7.14291M31.191 12.6027V7.14291M31.191 7.14291H36.9969M31.191 7.14291H25.3851" stroke="#0060FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>,
        text_data: 
        <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
            viewBox="0 0 512.001 512.001" fill="blue" xmlSpace="preserve">
        <g>
            <g>
                <path d="M447.321,0H125.555c-4.503,0-8.153,3.649-8.153,8.153v113.053c0,3.463,2.187,6.546,5.455,7.693
                    c3.267,1.145,6.902,0.103,9.065-2.6l25.38-31.726h81.849v44.569H64.68c-4.503,0-8.153,3.649-8.153,8.153v273.933
                    c0,0.27,0.014,0.539,0.04,0.809c0.012,0.116,0.034,0.229,0.05,0.345c0.021,0.148,0.039,0.297,0.067,0.443
                    c0.027,0.134,0.063,0.264,0.097,0.396c0.032,0.126,0.06,0.253,0.097,0.377c0.039,0.13,0.088,0.257,0.134,0.384
                    c0.045,0.124,0.085,0.248,0.135,0.37c0.05,0.12,0.108,0.234,0.162,0.35c0.059,0.125,0.114,0.25,0.179,0.373
                    c0.06,0.112,0.128,0.22,0.193,0.328c0.071,0.118,0.138,0.239,0.216,0.355c0.08,0.121,0.171,0.234,0.258,0.35
                    c0.073,0.097,0.14,0.197,0.217,0.291c0.161,0.196,0.332,0.384,0.51,0.564c0.011,0.011,0.02,0.023,0.03,0.034l82.616,82.616
                    c0.012,0.012,0.026,0.023,0.038,0.035c0.178,0.176,0.364,0.346,0.559,0.505c0.095,0.077,0.193,0.145,0.29,0.216
                    c0.116,0.087,0.23,0.177,0.351,0.258c0.114,0.076,0.234,0.143,0.35,0.213c0.111,0.066,0.22,0.136,0.334,0.198
                    c0.12,0.064,0.242,0.119,0.365,0.176c0.119,0.057,0.236,0.115,0.358,0.166c0.12,0.049,0.241,0.089,0.362,0.133
                    c0.129,0.047,0.259,0.097,0.391,0.137c0.121,0.037,0.242,0.063,0.364,0.093c0.136,0.035,0.271,0.073,0.41,0.1
                    c0.141,0.028,0.283,0.045,0.425,0.065c0.122,0.017,0.24,0.04,0.363,0.052c0.267,0.026,0.536,0.04,0.804,0.04H373.4
                    c4.503,0,8.153-3.649,8.153-8.153V147.296c0-4.504-3.65-8.153-8.153-8.153h-39.675v-44.57h81.849l25.38,31.727
                    c2.163,2.702,5.797,3.745,9.065,2.6c3.268-1.147,5.455-4.231,5.455-7.693V8.153C455.474,3.649,451.824,0,447.321,0z
                    M139.143,484.164l-54.78-54.78h28.147h26.633V484.164z M365.249,155.448v340.246h-209.8v-66.31h170.123
                    c4.503,0,8.153-3.649,8.153-8.153s-3.65-8.153-8.153-8.153H147.296H112.51H72.833V155.448h166.318v48.917H112.51
                    c-4.503,0-8.153,3.649-8.153,8.153s3.65,8.153,8.153,8.153h126.641v53.265H112.51c-4.503,0-8.153,3.649-8.153,8.153
                    s3.65,8.153,8.153,8.153h126.641v53.265H112.51c-4.503,0-8.153,3.649-8.153,8.153c0,4.504,3.65,8.153,8.153,8.153h126.641v13.588
                    c0,4.504,3.65,8.153,8.153,8.153h78.268c4.503,0,8.153-3.649,8.153-8.153V351.66v-69.571v-69.571v-57.07H365.249z M439.168,97.964
                    l-13.31-16.637c-1.547-1.933-3.889-3.059-6.366-3.059h-93.921c-4.503,0-8.153,3.649-8.153,8.153v60.875v65.223v69.571v69.571
                    v13.588h-61.962V351.66v-69.571v-69.571v-65.223V86.42c0-4.504-3.65-8.153-8.153-8.153h-93.921c-2.476,0-4.819,1.126-6.366,3.059
                    l-13.31,16.637V16.306h305.461V97.964z"/>
            </g>
        </g>
        <g>
            <g>
                <path d="M425.58,30.437h-56.527c-4.503,0-8.153,3.649-8.153,8.153c0,4.504,3.65,8.153,8.153,8.153h56.527
                    c4.503,0,8.153-3.649,8.153-8.153C433.733,34.087,430.083,30.437,425.58,30.437z"/>
            </g>
        </g>
        <g>
            <g>
                <path d="M338.616,30.437h-39.134c-4.503,0-8.153,3.649-8.153,8.153c0,4.504,3.65,8.153,8.153,8.153h39.134
                    c4.503,0,8.153-3.649,8.153-8.153C346.769,34.087,343.119,30.437,338.616,30.437z"/>
            </g>
        </g>
        <g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g>
        </svg>,
        descriptive_statistics: 
        <svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
            viewBox="0 0 419.668 419.668" fill="blue" xmlSpace="preserve">
        <path d="M383.488,105.815c11.525-25.28,23.318-50.44,35.136-75.583c3.569-7.595-2.421-18.398-11.774-15.315
            c-30.372,10.01-60.866,18.437-92.339,24.244c-4.893,0.903-8.46,7.328-6.789,11.955c3.559,9.843,15.121,13.119,27.238,13.968
            c-9.719,9.509-19.21,19.192-28.809,28.092c-20.461,18.971-43.889,37.258-61.314,59.462c-21.548-13.993-49.311-26.742-75.326-29.579
            c-3.342-1.7-7.171-2.056-10.807-0.346c-2.22,0.617-4.058,2.202-5.263,4.199c-25.501,29.281-51.619,58.02-78.548,86
            c-10.917,11.346-27.768,23.907-40.306,38.035c0.084-43.166-0.859-86.223-5.901-128.343c-1.311-10.961-19.506-16.294-21.501-2.91
            c-13.061,87.619-4.83,181.324-2.266,269.601C5.24,400.249,15.179,404.693,23.453,403c120.428,6.463,242.839-2.963,363.607-1.389
            c19.015,0.247,19.026-29.296,0-29.538c-5.941-0.075-12.001-0.197-17.966-0.284c-1.707-92.856-3.334-186.074-7.364-278.896
            c1.486,3.532,3.023,7.067,4.444,10.659C368.803,110.196,379.736,114.043,383.488,105.815z M34.263,377.564
            c-0.583-29.477-0.221-59.296,0.073-89.172c10.823-3.178,20.846-11.073,30.136-20.26c-3.889,35.146-1.126,71.581,0.129,106.627
            C54.469,375.618,44.325,376.432,34.263,377.564z M73.23,373.962c-2.643-37.769,0.326-75.743-1.428-113.431
            c8.702-9.511,16.694-19.471,23.852-26.861c8.148-8.411,16.068-17.032,24.055-25.589c-5.18,53.578-1.154,109.52,1.484,163.111
            C105.156,371.878,89.151,372.727,73.23,373.962z M165.744,370.139c-10.964,0.199-21.95,0.239-32.884,0.629
            c-2.888-57.062-0.213-114.83-4.77-171.602c14.242-15.444,28.279-31.074,42.098-46.908
            C166.597,224.646,166.723,297.683,165.744,370.139z M232.516,369.781c-18.436-0.109-36.881-0.099-55.305,0.138
            c3.1-71.958,5.28-145.232,1.822-217.269c4.931,2.555,9.813,5.116,15.082,7.495c13.942,6.297,27.346,13.818,41.478,19.646
            C232.5,242.9,233.422,306.597,232.516,369.781z M290.505,370.565c-15.491-0.245-30.965-0.522-46.497-0.657
            c2.183-62.467,4.022-126.192-0.046-188.664c1.912-0.392,3.605-1.287,5.045-2.527c0.76-0.203,1.528-0.357,2.261-0.756
            c15.842-8.606,30.005-20.58,43.545-33.263C291.261,219.849,291.663,295.357,290.505,370.565z M302.147,370.729
            c-0.087-77.174,1.539-154.658-1.224-231.796c8.78-8.436,17.346-17.016,25.982-25.007c9.093-8.419,18.806-16.746,28.422-25.221
            c-2.14,94.161-1.737,188.686-1.444,282.844C336.653,371.275,319.491,371.02,302.147,370.729z"/><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g>
        </svg>,
        cross_tabulation_data:
        <svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
            viewBox="0 0 502.664 502.664" xmlSpace="preserve">
            <g>
                <g>
                    <g>
                        <path style={{ fill: "blue" }} d="M0,22.186v458.293h502.664V22.186H0z M230.29,420.576H47.175v-89.842H230.29
                        C230.29,330.734,230.29,420.576,230.29,420.576z M230.29,289.62H47.175v-89.885H230.29
                        C230.29,199.735,230.29,289.62,230.29,289.62z M230.29,158.685H47.175V68.778H230.29
                        C230.29,68.778,230.29,158.685,230.29,158.685z M455.532,420.576H272.396v-89.842h183.136V420.576z M455.532,289.62H272.396
                        v-89.885h183.136V289.62z M455.532,158.685H272.396V68.778h183.136V158.685z"/>
                    </g>
                </g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g>
            </g>
        </svg>,
        line_graph:
            <svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
                viewBox="0 0 419.668 419.668" fill="blue" xmlSpace="preserve">
            <path d="M383.488,105.815c11.525-25.28,23.318-50.44,35.136-75.583c3.569-7.595-2.421-18.398-11.774-15.315
                c-30.372,10.01-60.866,18.437-92.339,24.244c-4.893,0.903-8.46,7.328-6.789,11.955c3.559,9.843,15.121,13.119,27.238,13.968
                c-9.719,9.509-19.21,19.192-28.809,28.092c-20.461,18.971-43.889,37.258-61.314,59.462c-21.548-13.993-49.311-26.742-75.326-29.579
                c-3.342-1.7-7.171-2.056-10.807-0.346c-2.22,0.617-4.058,2.202-5.263,4.199c-25.501,29.281-51.619,58.02-78.548,86
                c-10.917,11.346-27.768,23.907-40.306,38.035c0.084-43.166-0.859-86.223-5.901-128.343c-1.311-10.961-19.506-16.294-21.501-2.91
                c-13.061,87.619-4.83,181.324-2.266,269.601C5.24,400.249,15.179,404.693,23.453,403c120.428,6.463,242.839-2.963,363.607-1.389
                c19.015,0.247,19.026-29.296,0-29.538c-5.941-0.075-12.001-0.197-17.966-0.284c-1.707-92.856-3.334-186.074-7.364-278.896
                c1.486,3.532,3.023,7.067,4.444,10.659C368.803,110.196,379.736,114.043,383.488,105.815z M34.263,377.564
                c-0.583-29.477-0.221-59.296,0.073-89.172c10.823-3.178,20.846-11.073,30.136-20.26c-3.889,35.146-1.126,71.581,0.129,106.627
                C54.469,375.618,44.325,376.432,34.263,377.564z M73.23,373.962c-2.643-37.769,0.326-75.743-1.428-113.431
                c8.702-9.511,16.694-19.471,23.852-26.861c8.148-8.411,16.068-17.032,24.055-25.589c-5.18,53.578-1.154,109.52,1.484,163.111
                C105.156,371.878,89.151,372.727,73.23,373.962z M165.744,370.139c-10.964,0.199-21.95,0.239-32.884,0.629
                c-2.888-57.062-0.213-114.83-4.77-171.602c14.242-15.444,28.279-31.074,42.098-46.908
                C166.597,224.646,166.723,297.683,165.744,370.139z M232.516,369.781c-18.436-0.109-36.881-0.099-55.305,0.138
                c3.1-71.958,5.28-145.232,1.822-217.269c4.931,2.555,9.813,5.116,15.082,7.495c13.942,6.297,27.346,13.818,41.478,19.646
                C232.5,242.9,233.422,306.597,232.516,369.781z M290.505,370.565c-15.491-0.245-30.965-0.522-46.497-0.657
                c2.183-62.467,4.022-126.192-0.046-188.664c1.912-0.392,3.605-1.287,5.045-2.527c0.76-0.203,1.528-0.357,2.261-0.756
                c15.842-8.606,30.005-20.58,43.545-33.263C291.261,219.849,291.663,295.357,290.505,370.565z M302.147,370.729
                c-0.087-77.174,1.539-154.658-1.224-231.796c8.78-8.436,17.346-17.016,25.982-25.007c9.093-8.419,18.806-16.746,28.422-25.221
                c-2.14,94.161-1.737,188.686-1.444,282.844C336.653,371.275,319.491,371.02,302.147,370.729z"/><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g>
            </svg>,
        area_chart:
        <svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
            viewBox="0 0 419.668 419.668" fill="blue" xmlSpace="preserve">
        <path d="M383.488,105.815c11.525-25.28,23.318-50.44,35.136-75.583c3.569-7.595-2.421-18.398-11.774-15.315
            c-30.372,10.01-60.866,18.437-92.339,24.244c-4.893,0.903-8.46,7.328-6.789,11.955c3.559,9.843,15.121,13.119,27.238,13.968
            c-9.719,9.509-19.21,19.192-28.809,28.092c-20.461,18.971-43.889,37.258-61.314,59.462c-21.548-13.993-49.311-26.742-75.326-29.579
            c-3.342-1.7-7.171-2.056-10.807-0.346c-2.22,0.617-4.058,2.202-5.263,4.199c-25.501,29.281-51.619,58.02-78.548,86
            c-10.917,11.346-27.768,23.907-40.306,38.035c0.084-43.166-0.859-86.223-5.901-128.343c-1.311-10.961-19.506-16.294-21.501-2.91
            c-13.061,87.619-4.83,181.324-2.266,269.601C5.24,400.249,15.179,404.693,23.453,403c120.428,6.463,242.839-2.963,363.607-1.389
            c19.015,0.247,19.026-29.296,0-29.538c-5.941-0.075-12.001-0.197-17.966-0.284c-1.707-92.856-3.334-186.074-7.364-278.896
            c1.486,3.532,3.023,7.067,4.444,10.659C368.803,110.196,379.736,114.043,383.488,105.815z M34.263,377.564
            c-0.583-29.477-0.221-59.296,0.073-89.172c10.823-3.178,20.846-11.073,30.136-20.26c-3.889,35.146-1.126,71.581,0.129,106.627
            C54.469,375.618,44.325,376.432,34.263,377.564z M73.23,373.962c-2.643-37.769,0.326-75.743-1.428-113.431
            c8.702-9.511,16.694-19.471,23.852-26.861c8.148-8.411,16.068-17.032,24.055-25.589c-5.18,53.578-1.154,109.52,1.484,163.111
            C105.156,371.878,89.151,372.727,73.23,373.962z M165.744,370.139c-10.964,0.199-21.95,0.239-32.884,0.629
            c-2.888-57.062-0.213-114.83-4.77-171.602c14.242-15.444,28.279-31.074,42.098-46.908
            C166.597,224.646,166.723,297.683,165.744,370.139z M232.516,369.781c-18.436-0.109-36.881-0.099-55.305,0.138
            c3.1-71.958,5.28-145.232,1.822-217.269c4.931,2.555,9.813,5.116,15.082,7.495c13.942,6.297,27.346,13.818,41.478,19.646
            C232.5,242.9,233.422,306.597,232.516,369.781z M290.505,370.565c-15.491-0.245-30.965-0.522-46.497-0.657
            c2.183-62.467,4.022-126.192-0.046-188.664c1.912-0.392,3.605-1.287,5.045-2.527c0.76-0.203,1.528-0.357,2.261-0.756
            c15.842-8.606,30.005-20.58,43.545-33.263C291.261,219.849,291.663,295.357,290.505,370.565z M302.147,370.729
            c-0.087-77.174,1.539-154.658-1.224-231.796c8.78-8.436,17.346-17.016,25.982-25.007c9.093-8.419,18.806-16.746,28.422-25.221
            c-2.14,94.161-1.737,188.686-1.444,282.844C336.653,371.275,319.491,371.02,302.147,370.729z"/><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g><g></g>
        </svg>,
    }

    useEffect(() => {
        updateNextRoute("/client/dashboard/reports/create/preview-report");
        setCreateData(prevData => { return {...prevData, "researchType": "quantitative" }});
    }, [])

    
    const customStyles = {
        control: (styles) => ({
            ...styles,
            paddingTop: 8,
            paddingRight: 8,
            paddingLeft: 8,
            paddingBottom: 8,
            borderRadius: 10,
            background: "#F2F2F2",
            
        }),
        option: (provided, state) => ({
            ...provided,
            padding: 10
        })
    }
    const chartsData = {
        title: "Which do you prefer?",
        label: "Dano Vs Peak",
        labels: ["Dano", "Peak"],
        data: [19, 5],
        total: 24
    }
    
    const [ dataForCharts, setDataForCharts ] = useState([]);
    const [ quanType, setQuanType ] = useState("surveyData");
    const [ currentQuanTypeOptions, setCurrentQuanTypeOptions ] = useState([]);
    const [ disableReportOptions, setDisableReportOptions ] = useState(true);
    const [ currentData, setCurrentData ] = useState([]);
    const [ currentDataColumns, setCurrentDataColumns ] = useState([]);
    const [ analyticsData, setAnalyticsData ] = useState(null);
    const [ quanItemSelected, setQuanItemSelected ] = useState(null);
    const [ selectedQuanItemQuestionsData, setSelectedQuanItemQuestionsData ] = useState([]);
    const [ insightsLoading, setInsightsLoading ] = useState(false);
    const [ insightToGet, setInsightToGet ] = useState(null);
    const [ firstColumnSelected, setFirstColumnSelected ] = useState(null);
    const [ otherColumnSelected, setOtherColumnSelected ] = useState(null);
    const [ selectedData, setSelectedData ] = useState([]);
    const [ questionSelected, setQuestionSelected ] = useState(null);
    const [ quantitativeRoutes, setQuantitativeRoutes ] = useState([
        {title: "surveys", dataKey: "surveyData" },
        {title: "polls", dataKey: "pollData" },
        {title: "trivias", dataKey: "triviaData" }, 
        {title: "questionnaires", dataKey: "questionnaireData"}
    ]);

    const handleRouteSelection = (route) => {
        setQuanType(route);
        setCurrentQuanTypeOptions([]);
        setSelectedData([]);
        setInsightToGet(null);
        setFirstColumnSelected(null);
        setOtherColumnSelected(null);
        setQuanItemSelected(null);
        setSelected([]);
        setQuestionSelected(null);
    }

    const getArrayOfQuestionsAndAnswers = (inputArr) => {
        if (!Array.isArray(inputArr)) return []

        let extractedArr = inputArr.map(data => {
            if (!data.chartData) return {};

            let extractedData = data.chartData.map(dataItem => {
                if (dataItem.textType || dataItem.uploadType) return {
                    "question": dataItem.question,
                    "answers": dataItem.answers,
                }

                let questionAnswers = [];
                dataItem.datasets[0].data.forEach((val, index) => {
                    for (let i = 0; i < val; i++) questionAnswers.push(dataItem.labels[index]);
                });

                return {
                    "question": dataItem.datasets[0].label,
                    "answers": questionAnswers,
                }
            });
            return {
                "title": data.title,
                "data": extractedData,
            }
        });

        return extractedArr;
    }

    useEffect(() => {

        if (fileUploaded) return setQuantitativeRoutes([{title: "surveys", dataKey: "surveyData" }])

    }, [fileUploaded])

    useEffect(() => {
        if (!chartData && !analyticsData) {
            toast.info("No chart data.")
            return navigate(-1)
        }
        // let data = Object.values(chartData).flat().map(dataItem => { return dataItem });
        let data = chartData[quanType];
        setAnalyticsData(chartData);
        setDataForCharts(data);
        setCurrentQuanTypeOptions(data.map((dataItem, index) => ({"label": dataItem.title, "value": index})));

    }, [chartData])

    useEffect(() => {

        if (!quanItemSelected || insightsLoading) return setDisableReportOptions(true);

        setDisableReportOptions(false);

    }, [quanItemSelected, insightsLoading])

    useEffect(() => {

        if (!analyticsData) return

        const updatedData = analyticsData[quanType];
        
        setDataForCharts(updatedData);
        setCurrentQuanTypeOptions(updatedData.map((dataItem, index) => ({"label": dataItem.title, "value": index})));
        // setQuanItemSelected(null);
        
    }, [quanType, analyticsData])
    
    useEffect(() => {
        
        if (quanType === "surveyData" || quanType === "questionnaireData") {
            setSelectedQuanItemQuestionsData(getArrayOfQuestionsAndAnswers(dataForCharts));
        }

    }, [quanType, dataForCharts])

    useEffect(() => {

        if (!quanItemSelected) return

        const currentQuestionData = selectedQuanItemQuestionsData.find((data, index) => index === quanItemSelected.value);
        
        if (currentQuestionData) {
            setCurrentData(currentQuestionData.data);
            setCurrentDataColumns(currentQuestionData.data.map(item => item.question));
        }

    }, [quanItemSelected, selectedQuanItemQuestionsData])

    useEffect(() => {
        if (!quanItemSelected) return

        setSelectedData([]);
        setQuestionSelected(null);
        setInsightToGet(null)

    }, [quanItemSelected])

    
    useEffect(() => {

        if (!questionSelected) return

        const selectedQuestionIndexes = [];
        questionSelected.forEach(_ => {
            const foundIndex = currentDataColumns.findIndex(column => column === _.value);
            if (foundIndex !== -1) selectedQuestionIndexes.push(foundIndex);
        })

        let currentDataForCharts = dataForCharts[quanItemSelected.value];
        let currentQuestionsData = [];

        if (currentDataForCharts.chartData) {
            currentQuestionsData = currentDataForCharts.chartData.filter((dataItem, index) => selectedQuestionIndexes.includes(index));
        }
        
        const currentExtraInsightsSelected = selected.slice().filter(item => item.dataType === "Correlation" || item.dataType === "Regression" || item.dataType === "Cross Tabulation Data" || item.dataType === "Descriptive Statistics" || item.dataType === "Cluster Chart" || item.dataType === "Conjoint Chart" || item.dataType === "Max Difference Chart");
        const currentSelectedArray = selectedData.map(val => (
            (val.value === "Correlation" || val.value === "Regression" || val.value === "Cross Tabulation Data" || val.value === "Descriptive Statistics" || val.value === "Cluster Chart" || val.value === "Conjoint Chart" || val.value === "Max Difference Chart") ? {} :
            {
                dataType: val.value,
                data: currentQuestionsData,
            }
        )).filter(item => item);

        const uniqueChartElements = [...new Set(currentExtraInsightsSelected.concat(currentSelectedArray))]
        setSelected(uniqueChartElements);

    }, [currentDataColumns, dataForCharts, questionSelected, quanItemSelected, selectedData])

    const [showDropdown, setShowDropdown] = useState(false);
    const [selected, setSelected] = useState([]);

    useEffect(() => {
        updateCreateData("presentationData", selected);
        setCreateData(prevData => { return {...prevData, "researchType": "quantitative" }});
    }, [selected])

    const selectOptions = ["Pie Chat","Bar Chat","Horizontal Bars"];

    const dataSourceType = ["Preview Report","Export as CSV"];
    const chartsType = {
        BarChart: (values) => <BarChart data={values} addListElementWrapper={true} />,
        PieChart: (values) => <DoughnutChart data={values} addListElementWrapper={true} />,
        HorizontalBars: (values) => <CustomPolls data={values} addListElementWrapper={true} />,
        LineGraph: (values) => <LineChart data={values} addListElementWrapper={true} />,
        ScatterPlot: (values) => <ScatterChart data={values} addListElementWrapper={true} />,
        AreaChart: (values) => <AreaChart data={values} addListElementWrapper={true} />,
        RadarChart: (values) => <RadarChart data={values} addListElementWrapper={true} />,
        TextType: (values) => <ReportTextContent data={values} />,
        CorrelationOrRegression: (values) => <ReportImageContent data={values} />,
        CrossTabulationData: (values) => <ReportJsonTableData data={values} />,
        DescriptiveStatistics: (values) => <ReportJsonTableData data={values} />,
        ClusterChart: (values) => <ReportImageContent data={values} />,
        ConjointChart: (values) => <ReportImageContent data={values} />,
        MaxDifferenceChart: (values) => <ReportImageContent data={values} />,
        BoxandWhiskerChart: (values) => <BoxPlotChart data={values} addListElementWrapper={true} listElementWrapperClassName={"lg__report__List__Size_1 report__List__Auto__Width"} />,
        SunburstChart: (values) => <SunburstChart data={values} addListElementWrapper={true} listElementWrapperClassName={"lg__report__List__Size_1 report__List__Auto__Width"} />,
        SurfaceChart: (values) => <SurfaceChart data={values} addListElementWrapper={true} listElementWrapperClassName={"lg__report__List__Size_2"} />,
        FunnelChart: (values) => <FunnelChart data={values} addListElementWrapper={true} listElementWrapperClassName={"report__List__Auto__Width report__List__Auto__Height"} />,
        StockChart: (values) => <StockChart data={values} addListElementWrapper={true} listElementWrapperClassName={"lg__report__List__Size_1 report__List__Auto__Width report__List__Auto__Height"} />,
        WaterfallChart: (values) => <WaterfallChart data={values} addListElementWrapper={true} listElementWrapperClassName={"lg__report__List__Size_1 report__List__Auto__Width report__List__Auto__Height"} />,
        TreemapChart: (values) => <TreemapChart data={values} addListElementWrapper={true} listElementWrapperClassName={"report__List__Auto__Width report__List__Auto__Height"} />,
        TablesPlot: (values) => <TablesPlot data={values} addListElementWrapper={true} listElementWrapperClassName={"report__List__Auto__Width report__List__Auto__Height"} />,
        FileData: (values) => <ReportFileContent data={values} />,
        Correlation: (values) => <ReportJsonTableData data={values} />,
        Regression: (values) => <ReportJsonTableData data={values} />,
    }

    const Data = [
        {label: "Pie Chart",value: "Pie Chart"},
        {label: "Bar Chart", value: "Bar Chart"},
        {label: "Horizontal Bars", value: "Horizontal Bars"},
        {label: "Line Graph", value: "Line Graph"},
        {label: "Scatter Plot", value: "Scatter Plot"},
        {label: "Area Chart", value: "Area Chart"},
        {label: "Radar Chart", value: "Radar Chart"},
        {label: "Sunburst Chart", value: "Sunburst Chart"},
        {label: "Box and Whisker Chart", value: "Box and Whisker Chart"},
        {label: "Surface Chart", value: "Surface Chart"},
        {label: "Funnel Chart", value: "Funnel Chart"},
        {label: "Stock Chart", value: "Stock Chart"},
        {label: "Waterfall Chart", value: "Waterfall Chart"},
        {label: "Treemap Chart", value: "Treemap Chart"},
        {label: "Tables Plot", value: "Tables Plot"},
    ]

    const DataPlus = [
        {label: "Pie Chart",value: "Pie Chart"},
        {label: "Bar Chart", value: "Bar Chart"},
        {label: "Horizontal Bars", value: "Horizontal Bars"},
        {label: "Line Graph", value: "Line Graph"},
        {label: "Scatter Plot", value: "Scatter Plot"},
        {label: "Area Chart", value: "Area Chart"},
        {label: "Radar Chart", value: "Radar Chart"},
        {label: "Sunburst Chart", value: "Sunburst Chart"},
        {label: "Box and Whisker Chart", value: "Box and Whisker Chart"},
        {label: "Surface Chart", value: "Surface Chart"},
        {label: "Funnel Chart", value: "Funnel Chart"},
        {label: "Stock Chart", value: "Stock Chart"},
        {label: "Waterfall Chart", value: "Waterfall Chart"},
        {label: "Treemap Chart", value: "Treemap Chart"},
        {label: "Tables Plot", value: "Tables Plot"},
        {label: "Text Data", value: "Text Type"},
        {label: "Correlation", value: "Correlation"},
        {label: "Regression", value: "Regression"},
        {label: "Cross Tabulation Data", value: "Cross Tabulation Data"},
        {label: "Descriptive Statistics", value: "Descriptive Statistics"},
        {label: "Cluster Chart", value: "Cluster Chart"},
        {label: "Conjoint Chart", value: "Conjoint Chart"},
        {label: "Max Difference Chart", value: "Max Difference Chart"},
        {label: "File Data", value: "File Data"},
    ]

    const extraInsightOptions = [
        "Correlation",
        "Regression",
        "Cross Tabulation Data",
        "Descriptive Statistics",
        "Cluster Chart",
        "Conjoint Chart",
        "Max Difference Chart"
    ]

    const insightsGenerated = [];

    const CustomOption = ({ value, label }) => (
        <div className="CR2_options">
            {SVG[label.toLowerCase().split(" ").join("_")] || SVG["pie_chart"]}
            <span>{label}</span>
        </div>
    );

    const handleQuanItemSelected = (val) => {
        setQuanItemSelected(val);
        if (quanType === "surveyData" || quanType === "questionnaireData") {
            const currentQuestionData = selectedQuanItemQuestionsData.find((data, index) => index === val.value);

            if (currentQuestionData) {
                setCurrentData(currentQuestionData.data);
                setCurrentDataColumns(currentQuestionData.data.map(item => item.question));
            }

        }
    }

    const handleMultiSelect = (values) => {
        setSelectedData(values);
        
        if (quanType === "surveyData" || quanType === "questionnaireData") {
            const itemSelected = values.slice(-1)[0];
            if (itemSelected && extraInsightOptions.includes(itemSelected.label)){
                const existingInsight = insightsGenerated.find(insight => insight === itemSelected.label);
                
                if (!existingInsight) {
                    insightsGenerated.push(itemSelected.label);
                    setInsightToGet(itemSelected.label);
                    setFirstColumnSelected(null);
                    setOtherColumnSelected(null);
                    return
                }else {
                    setInsightToGet(null);
                    // const currentData = selected.slice();
                    // currentData.filter(item => item.dataType !== itemSelected.label);
                    // // setSelected(values);
                    // return
                }
            }

            setInsightToGet(null);
        }
        
        if (quanItemSelected) {
            if (quanType === "surveyData" || quanType === "questionnaireData") return

            let currentDataForCharts = dataForCharts[quanItemSelected.value];
            const newArray = values.map(val => (
                {
                    dataType: val.value,
                    data: currentDataForCharts.chartData ? currentDataForCharts.chartData.filter(item => typeof item === "object") : 
                    [currentDataForCharts],
                }
            ));
            return setSelected(newArray);
        }

        const newArray = values.map(val => (
            {
                dataType: val.value,
                data: dataForCharts.map(data => data.chartData ? data.chartData : data).flat().filter(item => typeof item === "object"),
            }
        ));
        // console.log(dataForCharts)
        // console.log(newArray)
        setSelected(newArray);
    }

    const handleCreate = () => {
        navigate("/client/dashboard/preview-report", {
            state: {data: selected, reportTitle: title}
        });
    }

    const load = true;
    const csvHeaders = [
        {label: "Title", key: "title"},
        {label: "Labels", key: "labels"},
        {label: "Total", key: "total"}
    ];
    // const csvData = selected.map(val => {
    //     if (!val.data) return {}

    //     if (val.data.title) {
    //         return {
    //             title: val.data.title,
    //             labels: val.data.labels.map((label, index) => label + " - " + val.data.data[index]),
    //             total : String(val.data.total) 
    //         }
    //     }
        
    //     return val.data.map(dataItem => {
    //         return {
    //             title: dataItem.datasets ? dataItem.datasets[0].label : "",
    //             labels: dataItem.labels ? dataItem.labels.map((label, index) => label + " - " + dataItem.datasets[0].data[index]) : [],
    //             total: dataItem.datasets ? String(dataItem.datasets[0].data.reduce((a, b) => a + b, 0)) : '0'
    //         }
    //     })
    // });
    const csvReport = {
        //add report title here
        filename: (title||"report")+".csv",
        headers: csvHeaders,
        // data: csvData
    }

    const handleColumnSelection = (col, val) => {
        if (col === "first") setFirstColumnSelected(val);
        if (col === "second") setOtherColumnSelected(val);

        const currentColumns = currentDataColumns.slice();
        let updatedColumnList;

        if (!Array.isArray(val)) {
            updatedColumnList = currentColumns.filter(column => column !== val);
        }else {
            updatedColumnList = currentColumns.filter(column => !val.includes(column));
        }

        setCurrentDataColumns(updatedColumnList);
    }

    const handleSelectQuestion = (val) => {
        setQuestionSelected(val);

        if (!val) return

        const selectedQuestionIndexes = [];
        val.forEach(_ => {
            const foundIndex = currentDataColumns.findIndex(column => column === _.value);
            if (foundIndex !== -1) selectedQuestionIndexes.push(foundIndex);
        })

        let currentDataForCharts = dataForCharts[quanItemSelected.value];
        let currentQuestionsData = [];

        if (currentDataForCharts.chartData) {
            currentQuestionsData = currentDataForCharts.chartData.filter((dataItem, index) => selectedQuestionIndexes.includes(index));
        }
        
        const currentExtraInsightsSelected = selected.slice().filter(item => item.dataType === "Correlation" || item.dataType === "Regression" || item.dataType === "Cross Tabulation Data" || item.dataType === "Descriptive Statistics" || item.dataType === "Cluster Chart" || item.dataType === "Conjoint Chart" || item.dataType === "Max Difference Chart");
        const currentSelectedArray = selectedData.map(val => (
            (val.value === "Correlation" || val.value === "Regression" || val.value === "Cross Tabulation Data" || val.value === "Descriptive Statistics" || val.value === "Cluster Chart" || val.value === "Conjoint Chart" || val.value === "Max Difference Chart") ? {} :
            {
                dataType: val.value,
                data: currentQuestionsData,
            }
        )).filter(item => item);
        const uniqueChartElements = [...new Set(currentExtraInsightsSelected.concat(currentSelectedArray))]
        setSelected(uniqueChartElements);
    }

    const getInsights = async () => {
        if (!quanItemSelected) return toast.info(`Please select a ${quantitativeRoutes.find(item => item.dataKey === quanType).title.slice(0, -1)}`);
        
        let newForm = new FormData();

        if (insightToGet === "Correlation" || insightToGet === "Regression") {
            if (!firstColumnSelected) return toast.info("Please select a question.");
            if (!otherColumnSelected) return toast.info("Please select another question.");

            currentData.forEach(item => { newForm.append("data[]", JSON.stringify(item)) });
            newForm.append("col_to_analyze", firstColumnSelected.value);
            otherColumnSelected.forEach(val => { newForm.append("other_columns[]", val.value) });
            
            setInsightsLoading(true);

            try {
                let data;
                if (insightToGet === "Correlation") {
                    data = await (await generateAnalyticalData("correlation-data", newForm)).data;
                } else {
                    data = await (await generateAnalyticalData("regression-data", newForm)).data;
                }
                
                setSelected((prevData) => { return [ ...prevData,  { 
                    dataType: insightToGet, 
                    tableType: true, 
                    tableData: data.table_data, 
                    rowNameData: data.rows_name_data  
                }]})
                // setInsightToGet(null)
                setInsightsLoading(false);
            } catch (error) {
                console.log(error);
                setInsightsLoading(false);
            }
        }
        if (insightToGet === "Cross Tabulation Data") {
            if (!firstColumnSelected) return toast.info("Please select a question.");
            if (!otherColumnSelected) return toast.info("Please select another question(s).");

            currentData.forEach(item => { newForm.append("data[]", JSON.stringify(item)) });
            newForm.append("col_to_analyze", firstColumnSelected.value);
            otherColumnSelected.forEach(val => { newForm.append("other_columns[]", val.value) });
            
            setInsightsLoading(true);

            try {
                const data = await (await generateAnalyticalData("cross-tabulation-data", newForm)).data;
                // table data
                setSelected((prevData) => { return [ ...prevData,  { dataType: "Cross Tabulation Data", tableType: true, tableData: data.table_data, rowNameData: data.rows_name_data }]})
                // setInsightToGet(null)
                setInsightsLoading(false);
            } catch (error) {
                console.log(error);
                setInsightsLoading(false);
            }
        }
        if (insightToGet === "Descriptive Statistics"){
            if (!firstColumnSelected) return toast.info("Please select a question.");
            
            newForm.append("col_to_analyze", firstColumnSelected.value);
            currentData.forEach(item => { newForm.append("data[]", JSON.stringify(item)) });
            setInsightsLoading(true);

            try {
                const data = await (await generateAnalyticalData("descriptive-data", newForm)).data;
                // table data
                setSelected((prevData) => { return [ ...prevData,  { dataType: "Descriptive Statistics", tableType: true, tableData: data.table_data, rowNameData: data.rows_name_data }]})
                // setInsightToGet(null)
                setInsightsLoading(false);
            } catch (error) {
                console.log(error);
                setInsightsLoading(false);
            }
        }
        if (insightToGet === "Cluster Chart"){
            if (!firstColumnSelected) return toast.info("Please select a question.");

            currentData.forEach(item => { newForm.append("data[]", JSON.stringify(item)) });
            newForm.append("column_to_analyze", firstColumnSelected.value);
            
            setInsightsLoading(true);

            try {
                const data = await (await generateAnalyticalData("cluster", newForm)).data;
                setSelected((prevData) => { return [ ...prevData,  { dataType: "Cluster Chart", imageType: true, imgUrl: data.image }]})
                // setInsightToGet(null)
                setInsightsLoading(false);
            } catch (error) {
                console.log(error);
                setInsightsLoading(false);
            }
        }
        if (insightToGet === "Conjoint Chart"){
            if (!firstColumnSelected) return toast.info("Please select a question.");

            currentData.forEach(item => { newForm.append("data[]", JSON.stringify(item)) });
            newForm.append("col_to_analyze", firstColumnSelected.value);
            otherColumnSelected.forEach(val => { newForm.append("other_columns[]", val.value) });
            
            setInsightsLoading(true);

            try {
                const data = await (await generateAnalyticalData("conjoint-insight", newForm)).data;
                setSelected((prevData) => { return [ ...prevData,  { dataType: "Conjoint Chart", imageType: true, imgUrl: data.image }]})
                // setInsightToGet(null)
                setInsightsLoading(false);
            } catch (error) {
                console.log(error);
                setInsightsLoading(false);
            }
        }
        if (insightToGet === "Max Difference Chart"){
            if (!firstColumnSelected) return toast.info("Please select a question.");

            currentData.forEach(item => { newForm.append("data[]", JSON.stringify(item)) });
            newForm.append("column_to_analyze", firstColumnSelected.value);
            
            setInsightsLoading(true);

            try {
                const data = await (await generateAnalyticalData("max-difference-insight", newForm)).data;
                setSelected((prevData) => { return [ ...prevData,  { dataType: "Max Difference Chart", imageType: true, imgUrl: data.image }]})
                // setInsightToGet(null)
                setInsightsLoading(false);
            } catch (error) {
                console.log(error);
                setInsightsLoading(false);
            }
        }
    }

    return (
        <div className="report_content">
            <h1 className="CR2_h1">{title ? title : "My Report Presentation"}</h1>
            <div className="CR2">
                {image && <img src={image} style={{width: "250px", height: "150px", objectFit: "contain"}} alt="" />}
                <div className="analytics_routes_div">
                    <>
                    {
                        React.Children.toArray(quantitativeRoutes.map((val, idx) => {
                            return <div className="analytics_routes" 
                                onClick={() => handleRouteSelection(val.dataKey)}
                                style={{
                                    background: quanType === val.dataKey ? "#DDE9F6" : "#F9F9F9", 
                                    color: quanType === val.dataKey ? "#0076F7" : "#7D8083"
                                }}>
                                    {val.title}
                            </div>
                        }))
                    }
                    </> 
                </div>
                <p style={{ marginTop: "20px"}}>Your {quantitativeRoutes.find(route => route.dataKey === quanType).title}</p>
                <div className="mini__Select__Container">
                    <Select
                        className="select"
                        styles={customStyles}
                        value={quanItemSelected}
                        options={currentQuanTypeOptions}
                        isClearable={true}
                        isSearchable={true}
                        onChange={(val) => handleQuanItemSelected(val)}
                        isDisabled={insightsLoading ? true : false}
                    />
                </div>
                <br />
                <p>Chart Options</p>
                <div className="CR2_multi">
                    <Select
                        isMulti
                        className="select"
                        styles={customStyles}
                        // defaultValue={Data[0]}
                        value={selectedData}
                        options={(quanType === "surveyData" || quanType === "questionnaireData") ? DataPlus : Data}
                        formatOptionLabel={CustomOption}
                        isClearable={true}
                        isSearchable={true}
                        onChange={(val) => handleMultiSelect(val)}
                        isDisabled={(insightsLoading || disableReportOptions) ? true : false}
                        // isOptionDisabled={() => state.jobs.length == 3}
                    />
                </div>
                {
                    !insightToGet && ( quanType === "surveyData" || quanType === "questionnaireData") && <>
                        <br />
                        <p>Select question</p>
                        <div className="CR2_multi">
                            <Select
                                isMulti
                                className="select"
                                styles={customStyles}
                                value={questionSelected}
                                options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                isClearable={true}
                                isSearchable={true}
                                isDisabled={disableReportOptions ? true : false}
                                onChange={(val) => handleSelectQuestion(val)}
                            />
                        </div>
                    </>
                }
                {
                    insightToGet && 
                    <div>
                        {
                            (insightToGet === "Correlation" || insightToGet === "Regression") ? <div className="extra__Insights__Info__Container">
                                <div>
                                    <p>First Question</p>
                                    <Select
                                        className="select"
                                        styles={customStyles}
                                        value={firstColumnSelected}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions) ? true : false}
                                        onChange={(val) => handleColumnSelection("first", val)}
                                    />
                                </div>
                                <div>
                                    <p>Other Question(s)</p>
                                    <Select
                                        className="select"
                                        isMulti
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions || !firstColumnSelected) ? true : false}
                                        onChange={(val) => handleColumnSelection("second", val)}
                                    />
                                </div>
                                <button onClick={() => getInsights()}>{insightsLoading ? <LoadingSpinner /> : 'Go'}</button>
                            </div> :
                            insightToGet === "Cross Tabulation Data" ? <div className="extra__Insights__Info__Container">
                                <div>
                                    <p>First Question</p>
                                    <Select
                                        className="select"
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions) ? true : false}
                                        onChange={(val) => handleColumnSelection("first", val)}
                                    />
                                </div>
                                <div>
                                    <p>Other Question(s)</p>
                                    <Select
                                        className="select"
                                        isMulti
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions || !firstColumnSelected) ? true : false}
                                        onChange={(val) => handleColumnSelection("second", val)}
                                    />
                                </div>
                                <button onClick={() => getInsights()}>{insightsLoading ? <LoadingSpinner /> : 'Go'}</button>
                            </div> :
                            insightToGet === "Descriptive Statistics" ? <>
                                <div className="extra__Insights__Info__Container">
                                    <div>
                                        <p>Question to analyze</p>
                                        <Select
                                            className="select"
                                            styles={customStyles}
                                            options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                            isClearable={true}
                                            isSearchable={true}
                                            isDisabled={(insightsLoading || disableReportOptions) ? true : false}
                                            onChange={(val) => handleColumnSelection("first", val)}
                                        />
                                    </div>
                                    <button style={{ marginLeft: "0"}} onClick={() => getInsights()}>{insightsLoading ? <LoadingSpinner /> : 'Go'}</button>
                                </div>
                            </> :
                            insightToGet ===  "Cluster Chart" ? <div className="extra__Insights__Info__Container">
                                <div>
                                    <p>Question to analyze</p>
                                    <Select
                                        className="select"
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions) ? true : false}
                                        onChange={(val) => handleColumnSelection("first", val)}
                                    />
                                </div>
                                <button onClick={() => getInsights()}>{insightsLoading ? <LoadingSpinner /> : 'Go'}</button>
                            </div> :
                            insightToGet === "Conjoint Chart" ? <div className="extra__Insights__Info__Container">
                                <div>
                                    <p>First Question</p>
                                    <Select
                                        className="select"
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions) ? true : false}
                                        onChange={(val) => handleColumnSelection("first", val)}
                                    />
                                </div>
                                <div>
                                    <p>Other Question(s)</p>
                                    <Select
                                        isMulti
                                        className="select"
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions || !firstColumnSelected) ? true : false}
                                        onChange={(val) => handleColumnSelection("second", val)}
                                    />
                                </div>
                                <button onClick={() => getInsights()}>{insightsLoading ? <LoadingSpinner /> : 'Go'}</button>
                            </div> :
                            insightToGet === "Max Difference Chart" ? <div className="extra__Insights__Info__Container">
                                <div>
                                    <p>Question to analyze</p>
                                    <Select
                                        className="select"
                                        styles={customStyles}
                                        options={currentDataColumns.map(_ => ({ label: _, value: _}))}
                                        isClearable={true}
                                        isSearchable={true}
                                        isDisabled={(insightsLoading || disableReportOptions) ? true : false}
                                        onChange={(val) => handleColumnSelection("first", val)}
                                    />
                                </div>
                                <button onClick={() => getInsights()}>{insightsLoading ? <LoadingSpinner /> : 'Go'}</button>
                            </div> : <></>
                        }
                    </div>
                }
                {/* <div className="CR2_top">
                    
                    <div className="CR2_multi" style={{padding:"0px",background:"none"}}>
                        
                        <Select
                        isMulti
                        className="select"
                        styles={customStyles}
                        // defaultValue={Data[0]}
                        options={Data}
                        formatOptionLabel={CustomOption}
                        isClearable={true}
                        isSearchable={true}
                        onChange={(val) => handleMultiSelect(val)}
                        // isOptionDisabled={() => state.jobs.length == 3}
                        />
                    </div>
                    <div className="CR2_tops">
                        <div className="CR2_dropdown_initial" ref={dropdownRef}
                        onClick={() => setShowDropdown(!showDropdown)}>
                            <svg width="22" height="21" viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11 13.2333V1.06519M11 13.2333L7 9.17729M11 13.2333L15 9.17729M1 15.2614L1.621 17.7812C1.72915 18.2199 1.97882 18.6094 2.33033 18.8878C2.68184 19.1661 3.11501 19.3173 3.561 19.3174H18.439C18.885 19.3173 19.3182 19.1661 19.6697 18.8878C20.0212 18.6094 20.2708 18.2199 20.379 17.7812L21 15.2614" stroke="#0060FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span style={{color: "#0060FF"}}>Export</span>
                        </div>
                        <div className="CR2_dropdown">
                            {showDropdown && <>
                                <div onClick={() => handleCreate()}>
                                    <span>Preview Report</span>
                                </div>
                                <div>
                                    <CSVLink {...csvReport}>Export as CSV</CSVLink>
                                </div>
                            </>}
                        </div>
                    </div>
                </div> */}
                <div className="CR2_main">
                    {load  && <ul className="CR2_main_lists">
                        {React.Children.toArray(selected.map((val, idx) => {
                            return <>
                                {
                                    !val.data ? <>
                                        {
                                            val.imageType ? <>
                                                {chartsType[val.dataType.split(" ").join("")](val)}
                                            </> :

                                            val.tableType ? <>
                                                {
                                                    Array.isArray(val.tableData) ? 
                                                    
                                                    React.Children.toArray(val.tableData.map((dataItem, index) => {
                                                        return <>
                                                            {chartsType[val.dataType.split(" ").join("")]({ tableData: dataItem, rowNameData: val.rowNameData[index], hideLastColumn: val.dataType === "Cross Tabulation Data" ? true : false})}
                                                        </>
                                                    })) :
                                                    <>
                                                        {chartsType[val.dataType.split(" ").join("")](val)}
                                                    </>
                                                }
                                            </> : <></>
                                        }
                                    </> :

                                    React.Children.toArray(val.data.map(chartDataItem => {
                                        // console.log(chartDataItem)
                                        if (chartDataItem && chartDataItem.textType) return <>
                                            {chartsType[val.dataType.split(" ").join("")](chartDataItem)}
                                        </>
                                        if (chartDataItem && chartDataItem.uploadType) return <>
                                            {chartsType[val.dataType.split(" ").join("")](chartDataItem)}
                                        </>

                                        if (chartDataItem && chartDataItem.datasets && chartDataItem.datasets[0].data.length < 1) return <></>
                                        if (chartDataItem && !chartDataItem.datasets && chartDataItem.data && chartDataItem.data.length < 1) return <></>

                                        return <>
                                            {chartsType[val.dataType.split(" ").join("")](chartDataItem)}
                                        </>
                                    }))
                                }
                            </>
                        }))}
                    </ul>}
                </div>
            </div>
        </div>
    )
}

export default CreateReport2;