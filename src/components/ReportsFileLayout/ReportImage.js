import React from "react";

export const ReportImageContent = ({ data }) => {
    return <>
        {
            !data.imgUrl ? <></> :

            <li className="AMD_li_text">
                <div>
                    <img src={"data:image/png;base64," + data.imgUrl} alt={data.imgUrl} />
                </div>
            </li>
        }
    </>
}