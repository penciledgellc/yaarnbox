import "./css/bootstrap.min.css";
import "./css/tether.min.css";
import "./css/form_builder.min.css";
import React, { useEffect, useMemo, useRef, useState } from "react";
import useExternalScript from "../../../../../../../hooks/useExternalScripts";
import { AiOutlineClose } from "react-icons/ai";
// import { Helmet } from "react-helmet";


const NewForm = ({ formType, updateCreateData, updateNextRoute }) => {
    
    const [ toolbarItems, setToolbarItems ] = useState([]);
    const [ updateForm, setUpdateForm ] = useState(false);
    const previewRef = useRef(null);
    const questionsRef = useRef(null);

    useEffect(() => {
        updateCreateData("formData", null);
        updateNextRoute("/client/dashboard/projects/create/invite");
    }, [])

    const pollItems = useMemo(() => [
        { class: "title", text: "Heading" },
        { class: "radio", text: "Radio Button", noChildOptions: true },
    ], []);

    const triviaItems = useMemo(() => [
        { class: "title", text: "Heading" },
        { class: "radio", text: "Radio Button", noChildOptions: true },
    ], []);

    const inputFormItems = useMemo(() => [
        { class: "textfield", text: "Single Open" },
        { class: "textarea", text: "Multiple Open" },
        // { class: "select", text: "Select" },
        { class: "radio", text: "Single Choice" },
        { class: "checkbox", text: "Multiple Choice" },
        { class: "range", text: "Rating" },
        { class: "singlegrid", text: "Single Grid" },
        { class: "multigrid", text: "Multiple Grid"},
    ], []);

    const allItems = useMemo(() => [
        { class: "title", text: "Heading" },
        // { class: "paragraph", text: "Paragraph"},
        { class: "textfield", text: "Single Open" },
        { class: "textarea", text: "Multiple Open" },
        // { class: "select", text: "Select" },
        { class: "range", text: "Rating" },
        { class: "radio", text: "Single Choice" },
        { class: "checkbox", text: "Multiple Choice" },
        { class: "file", text: "File Upload"},
        // { class: "email", text: "Email"},
        { class: "number", text: "Number" },
        { class: "singlegrid", text: "Single Grid" },
        { class: "multigrid", text: "Multiple Grid"}
        // { class: "password", text: "Password" },
        // { class: "date", text: "Date" },
        // { class: "button", text: "Button" },
    ], [])

    useExternalScript("/js/jquery.min.js");
    useExternalScript("/js/jquery-ui.min.js");
    useExternalScript("/js/tether.min.js");
    useExternalScript("/js/bootstrap.min.js");
    useExternalScript("/js/form_builder.min.js");

    useEffect(() => {
        
        if (formType === "polls") return setToolbarItems(pollItems);
        if (formType === "trivia") return setToolbarItems(triviaItems);

        setToolbarItems(allItems);

    }, [formType, allItems, pollItems, triviaItems])

    useEffect(() => {

        if (!previewRef.current) return;
        
        updateCreateData("formData", Array.from(previewRef.current.childNodes));
        
    }, [updateForm])

    const handleFormItemClick = (el) => {
        if (!questionsRef.current) return

        if (!questionsRef.current.children[2]) return

        const removeChildrenBorderColors = () => Array.from(questionsRef.current.children[3].childNodes).forEach(child => child.style.borderColor = "#D9D9D9");

        removeChildrenBorderColors();

        if (el.nodeName !== "SPAN" || el.nodeName !== "I") el.style.borderColor = "blue";
        if (el.nodeName === "SPAN") el.parentElement.style.borderColor = "blue";
        if (el.nodeName === "I") el.parentElement.style.borderColor = "blue";

        questionsRef.current.parentElement.style.display = "none";

        setTimeout(1200, removeChildrenBorderColors());
        setUpdateForm(!updateForm);
    }

    return <>
        {/* <Helmet>
            <script src="/js/jquery.min.js" type="text/javascript"></script>
            <script src="/js/jquery-ui.min.js" type="text/javascript"></script>
            <script src="/js/tether.min.js" type="text/javascript"></script>
            <script src="/js/bootstrap.min.js" type="text/javascript"></script>
            <script src="/js/form_builder.min.js" type="text/javascript"></script>
        </Helmet> */}
        <div className="form_builder_1" style={{ marginTop: "25px" }} onMouseOver={() => setUpdateForm(!updateForm)}>
            <div className="row" onMouseOver={() => setUpdateForm(!updateForm)}>
                <div className="col-sm-3" onMouseOver={() => setUpdateForm(!updateForm)}>
                    <nav className="nav-sidebar">
                        <h1>Form Items</h1>
                        <hr />
                        <ul className="nav">
                            {
                                React.Children.toArray(toolbarItems.map(item => {
                                    return <li className={`form_bal_${item.noChildOptions ? 'no_parent_' + item.class : item.class}`} onClick={() => setUpdateForm(!updateForm)} onMouseOver={() => setUpdateForm(!updateForm)}>
                                        <span>{item.text} <i className="fa fa-plus-circle pull-right"></i></span>
                                    </li>
                                }))
                            }
                        </ul>
                    </nav>
                </div>
                <div className="col-md-5 bal_builder" onMouseOver={() => setUpdateForm(!updateForm)}>
                    { formType === "trivia" && <p className="form__Trivia__Info">To select the answer for a question, simply click on the correct option</p> }
                    <div className="form_builder_area" onMouseOver={() => setUpdateForm(!updateForm)}></div>
                </div>
                <div className="col-md-4" onMouseOver={() => setUpdateForm(!updateForm)}>
                    <div className="col-md-12">
                        <form className="form-horizontal">
                            <div className="preview" ref={previewRef} onMouseOver={() => setUpdateForm(!updateForm)}></div>
                            <div style={{ display: "none" }} className="form-group plain_html"><textarea rows="50" className="form-control"></textarea></div>
                        </form>
                    </div>
                </div>
            </div>
            <div className="scratch___Options__Overlay">
                <div className="scratch__Options__Container" ref={questionsRef}>
                    <AiOutlineClose className="form__Close__Icon" />
                    <span className="report_big_txt">Select Question Type</span>
                    <span className="report_small_txt" style={{ whiteSpace: "nowrap"}}>What type of question will you be adding?</span>
                
                    <ul>
                        {
                            React.Children.toArray(inputFormItems.map(item => {
                                return <li className={`form_bal_mini_${item.class}`} onClick={(e) => handleFormItemClick(e.target)}>
                                    <span>{item.text} <i className="fa fa-plus-circle pull-right"></i></span>
                                </li>
                            }))
                        }
                    </ul>
                </div>
            </div>
        </div>
    </>
}

export default NewForm;
