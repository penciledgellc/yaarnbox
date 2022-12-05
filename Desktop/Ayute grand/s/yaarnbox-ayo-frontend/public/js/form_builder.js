var parentFieldRef = null;
var closeFormFieldRef = null;
var currentCloseOptions = [];
$(document).ready(function () {
    $(".form_bal_textfield").draggable({
        helper: function () {
            return getTextFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_textarea").draggable({
        helper: function () {
            return getTextAreaFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_number").draggable({
        helper: function () {
            return getNumberFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_email").draggable({
        helper: function () {
            return getEmailFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_password").draggable({
        helper: function () {
            return getPasswordFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_date").draggable({
        helper: function () {
            return getDateFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_button").draggable({
        helper: function () {
            return getButtonFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_select").draggable({
        helper: function () {
            return getSelectFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_radio").draggable({
        helper: function () {
            return getRadioFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_no_parent_radio").draggable({
        helper: function () {
            return getRadioFieldHTML(true);
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_checkbox").draggable({
        helper: function () {
            return getCheckboxFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_range").draggable({
        helper: function () {
            return getRangeFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_title").draggable({
        helper: function () {
            return getHeadingFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_paragraph").draggable({
        helper: function () {
            return getParagraphFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_file").draggable({
        helper: function () {
            return getFileUploadFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_singlegrid").draggable({
        helper: function () {
            return getSingleGridFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    });
    $(".form_bal_multigrid").draggable({
        helper: function () {
            return getMultiGridFieldHTML();
        },
        connectToSortable: ".form_builder_area"
    })

    $(".form_builder_area").sortable({
        cursor: 'move',
        placeholder: 'placeholder',
        start: function (e, ui) {
            ui.placeholder.height(ui.helper.outerHeight());
        },
        stop: function (ev, ui) {
            getPreview();
        }
    });
    $(".form_builder_area").disableSelection();

    function getButtonFieldHTML() {
        var field = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="button" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" readonly name="class_' + field + '" class="form-control form_input_button_class" placeholder="Class" value="btn btn-primary" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><input type="text" name="value_' + field + '" data-field="' + field + '" class="form-control form_input_button_value" value="Submit" placeholder="Value"/></div></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getTextFieldHTML() {
        var field = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="text" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><input type="text" name="placeholder_' + field + '" data-field="' + field + '" class="form-control form_input_placeholder" placeholder="Placeholder"/></div></div><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field + '" class="form-check-input form_input_req selection_" value="answered"><br /><p>Add question if answered</p></label></div><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field + '" class="form-check-input form_input_req selection_" value="not answered"><br /><p>Add question if not answered</p></label></div></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getNumberFieldHTML() {
        var field = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="number" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><input type="text" name="placeholder_' + field + '" data-field="' + field + '" class="form-control form_input_placeholder" placeholder="Placeholder"/></div></div><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field +'" class="form-check-input form_input_req selection_" value="answered"><br /><p>Add question if answered</p></label></div><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field +'" class="form-check-input form_input_req selection_" value="not answered"><br /><p>Add question if not answered</p></label></div></div></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getEmailFieldHTML() {
        var field = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="email" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><input type="text" name="placeholder_' + field + '" data-field="' + field + '" class="form-control form_input_placeholder" placeholder="Placeholder"/></div></div><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="checkbox" class="form-check-input form_input_req">Required</label></div></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getPasswordFieldHTML() {
        var field = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="password" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><input type="text" name="placeholder_' + field + '" data-field="' + field + '" class="form-control form_input_placeholder" placeholder="Placeholder"/></div></div><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="checkbox" class="form-check-input form_input_req">Required</label></div></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getDateFieldHTML() {
        var field = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="date" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="checkbox" class="form-check-input form_input_req">Required</label></div></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getTextAreaFieldHTML() {
        var field = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="textarea" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><input type="text" name="placeholder_' + field + '" data-field="' + field + '" class="form-control form_input_placeholder" placeholder="Placeholder"/></div></div><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field +'" class="form-check-input form_input_req selection_" value="answered"><br /><p>Add question if answered</p></label></div><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field +'" class="form-check-input form_input_req selection_" value="not answered"><br /><p>Add question if not answered</p></label></div></div></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getSelectFieldHTML() {
        var field = generateField();
        var opt1 = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr/><div class="row li_row form_output" data-type="select" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><select name="select_' + field + '" class="form-control"><option data-opt="' + opt1 + '" value="Value">Option</option></select></div></div></div><div class="row li_row"><div class="col-md-12"><div class="field_extra_info_' + field + '"><div data-field="' + field + '" class="row select_row_' + field + '" data-opt="' + opt1 + '"><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield '+ field +'" class="form-check-input form_input_req selection_" value="answered"><br /><p>Add question if answered</p></label></div></div><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field +'" class="form-check-input form_input_req selection_" value="not answered"><br /><p>Add question if not answered</p></label></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Option" class="s_opt form-control"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="s_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_select" data-field="' + field + '"></i></div></div></div></div></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getRadioFieldHTML(hideAddChildOptions) {
        var field = generateField();
        var opt1 = generateField();
        var html = '';

        if (hideAddChildOptions) {
            html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr/><div class="row li_row form_output" data-type="radio" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><div class="mt-radio-list radio_list_' + field + '"><label class="mt-radio mt-radio-outline"><input data-opt="' + opt1 + '" type="radio" name="radio_' + field + '" value="Value"> <p class="r_opt_name_' + opt1 + '">Value</p><span></span></label></div></div></div></div><div class="col-md-12"><div class="field_extra_info_' + field + '"><div data-field="' + field + '" class="row radio_row_' + field + '" data-opt="' + opt1 + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="r_opt form-control" style="display: none;"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="r_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_radio" data-field="' + field + '"></i></div></div></div></div></div></div>';
            return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
        }

        html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr/><div class="row li_row"><div class="col-md-12"><label class="form-check-label"><input data-field="' + field + '" type="file" accept=".txt" name="file-upload-selection ' + field +'" class="form-check-input form_input_external_file_upload" style="display: none;"><br/><span class="external_options_upload">Populate options with external text file</span></label></div></div><div class="row li_row form_output" data-type="radio" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><div class="mt-radio-list radio_list_' + field + '"><label class="mt-radio mt-radio-outline"><input data-opt="' + opt1 + '" type="radio" name="radio_' + field + '" value="Value"> <p class="r_opt_name_' + opt1 + '">Value</p><span></span></label></div></div></div></div><div class="row li_row"><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field +'" class="form-check-input form_input_req selection_" value="answered"><br/><p>Add question if answered</p></label></div></div><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field +'" class="form-check-input form_input_req selection_" value="not answered"><br/><p>Add question if not answered</p></label></div></div><div class="col-md-12"><div class="field_extra_info_' + field + '"><div data-field="' + field + '" class="row radio_row_' + field + '" data-opt="' + opt1 + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="r_opt form-control" style="display: none;"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="r_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_radio" data-field="' + field + '"></i></div></div></div></div></div><div class="row li_row"><div class="col-md-12"><label><input type="checkbox" data-field="' + field + '" class="close__Form__Selection"></input> Close form if option selected</label></div><div class="col-md-12"><div class="form-group"><label><input class="randomisation_selection" type="checkbox"></input> Add randomisation</label></div></div></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getCheckboxFieldHTML() {
        var field = generateField();
        var opt1 = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr/><div class="row li_row"><div class="col-md-12"><label class="form-check-label"><input data-field="' + field + '" type="file" accept=".txt" name="file-upload-selection ' + field +'" class="form-check-input form_input_external_file_upload" style="display: none;"><br/><span class="external_options_upload">Populate options with external text file</span></label></div></div><div class="row li_row form_output" data-type="checkbox" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><div class="mt-checkbox-list checkbox_list_' + field + '"><label class="mt-checkbox mt-checkbox-outline"><input data-opt="' + opt1 + '" type="checkbox" name="checkbox_' + field + '" value="Value"> <p class="c_opt_name_' + opt1 + '">Value</p><span></span></label></div></div></div></div><div class="row li_row"><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field + '" class="form-check-input form_input_req selection_" value="answered"><br /><p>Add question if answered</p></label></div></div><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field +'" class="form-check-input form_input_req selection_" value="not answered"><br /><p>Add question if not answered</p></label></div></div><div class="col-md-12"><div class="field_extra_info_' + field + '"><div data-field="' + field + '" class="row checkbox_row_' + field + '" data-opt="' + opt1 + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="c_opt form-control"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="c_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_checkbox" data-field="' + field + '"></i></div></div></div></div></div><div class="col-md-12"><div class="form-group"><label><input class="randomisation_selection" type="checkbox"></input> Add randomisation</label></div></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getRangeFieldHTML() {
        var field = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="range" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Rating title" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field +'" class="form-check-input form_input_req selection_" value="answered"><br /><p>Add question if answered</p></label></div><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field + '" class="form-check-input form_input_req selection_" value="not answered"><br /><p>Add question if not answered</p></label></div></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getHeadingFieldHTML() {
        var field = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="heading" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Heading" data-field="' + field + '"/></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getParagraphFieldHTML() {
        var field = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="paragraph" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Paragraph" data-field="' + field + '"/></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getFileUploadFieldHTML() {
        var field = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="file" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><select class="select_file_type" data-field="' + field + '" default-value="default_"><option value="default_" selected disabled>Select file type</option><option value="photo">Photo</option><option value="sound">Sound</option><option value="video">Video</option></select></div></div><div class="col-md-12"><div class="form-group"><input type="file" name="file_' + field + '" class="form-control form_input_file" value="" data-field="' + field + '"/></div></div>';
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getSingleGridFieldHTML() {
        var field = generateField();
        var field1 = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button class="btn btn-primary btn-sm remove_bal_field pull-right" type="button" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr /><div class="row li_row form_output" data-type="single_grid" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input class="form-control form_input_label" type="text" name="label_' + field + '" value="Label" data-field="' + field + '" /></div><div class="form-group table-responsive"><table class="table table-bordered table-hover"><thead class="thead-primary" data-field="' + field + '"><tr><th></th><th scope="col"><input class="form-control single-grid-col" type="text" name="" value="Column 1" /></th><th class="white_Bg align_Vert_Middle"><div class="table__Cell"><i class="fa fa-plus-circle pull-right add_more_col_single_grid" data-field="' + field + '" /></div></th></tr></thead><tbody class="white_Bg" data-field="' + field + '"><tr><th scope="row" class="thead-primary"><input class="form-control single-grid-row" type="text" name="" value="Value 1" /></th><td class="align_Vert_Middle"><div class="table_Cell"><input type="radio" name="radio_' + field1 + '" value="Value" /></div></td></tr></tbody></table></div></div></div><div class="row li_row"><div class="col-md-6"><p class="new_Row_Item"><span>Add new row</span><i class="fa fa-plus-circle pull-right add_more_row_single_grid" data-field="' + field + '" /></p></div></div><hr /><div class="row li_row"><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield '+ field +'" class="form-check-input form_input_req selection_" value="answered"><br /><p>Add question if answered</p></label></div></div><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field +'" class="form-check-input form_input_req selection_" value="not answered"><br /><p>Add question if not answered</p></label></div></div></div></div></div>'
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }
    function getMultiGridFieldHTML() {
        var field = generateField();
        var field1 = generateField();
        var html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button class="btn btn-primary btn-sm remove_bal_field pull-right" type="button" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr /><div class="row li_row form_output" data-type="multi_grid" data-field="' + field + '"><div class="col-md-12"><div class="form-group"><input class="form-control form_input_label" type="text" name="label_' + field + '" value="Label" data-field="' + field + '" /></div><div class="form-group table-responsive"><table class="table table-bordered table-hover"><thead class="thead-primary" data-field="' + field + '"><tr><th></th><th scope="col"><input class="form-control multi-grid-col" type="text" name="" value="Column 1" /></th><th class="white_Bg align_Vert_Middle"><div class="table__Cell"><i class="fa fa-plus-circle pull-right add_more_col_multi_grid" data-field="' + field + '" /></div></th></tr></thead><tbody class="white_Bg" data-field="' + field + '"><tr><th scope="row" class="thead-primary"><input class="form-control multi-grid-row" type="text" name="" value="Value 1" /></th><td class="align_Vert_Middle"><div class="table_Cell"><input type="checkbox" name="checkbox_' + field1 + '" value="Value" /></div></td></tr></tbody></table></div></div></div><div class="row li_row"><div class="col-md-6"><p class="new_Row_Item"><span>Add new row</span><i class="fa fa-plus-circle pull-right add_more_row_multi_grid" data-field="' + field + '" /></p></div></div><hr /><div class="row li_row"><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield '+ field +'" class="form-check-input form_input_req selection_" value="answered"><br /><p>Add question if answered</p></label></div></div><div class="col-md-12"><div class="form-check"><label class="form-check-label"><input data-field="' + field + '" type="radio" name="selection-textfield ' + field +'" class="form-check-input form_input_req selection_" value="not answered"><br /><p>Add question if not answered</p></label></div></div></div></div></div>'
        return $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
    }

    $(document).on('click', '.add_more_select', function () {
        $(this).closest('.form_builder_field').css('height', 'auto');
        var field = $(this).attr('data-field');
        var option = generateField();
        $('.field_extra_info_' + field).append('<div data-field="' + field + '" class="row select_row_' + field + '" data-opt="' + option + '"><div class="col-md-4"><div class="form-group"><input type="text" value="Option" class="s_opt form-control"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="s_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_select" data-field="' + field + '"></i><i class="margin-top-5 margin-left-5 fa fa-times-circle default_red fa-2x remove_more_select" data-field="' + field + '"></i></div></div>');
        var options = '';
        $('.select_row_' + field).each(function () {
            var opt = $(this).find('.s_opt').val();
            var val = $(this).find('.s_val').val();
            var s_opt = $(this).attr('data-opt');
            options += '<option data-opt="' + s_opt + '" value="' + val + '">' + opt + '</option>';
        });
        $('select[name=select_' + field + ']').html(options);
        getPreview();
    });
    $(document).on('click', '.add_more_radio', function () {
        $(this).closest('.form_builder_field').css('height', 'auto');
        var field = $(this).attr('data-field');
        var option = generateField();
        $('.field_extra_info_' + field).append('<div data-opt="' + option + '" data-field="' + field + '" class="row radio_row_' + field + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="r_opt form-control" style="display: none;"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="r_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_radio" data-field="' + field + '"></i><i class="margin-top-5 margin-left-5 fa fa-times-circle default_red fa-2x remove_more_radio" data-field="' + field + '"></i></div></div>');
        var options = '';
        $('.radio_row_' + field).each(function () {
            var opt = $(this).find('.r_opt').val();
            var val = $(this).find('.r_val').val();
            var s_opt = $(this).attr('data-opt');
            options += '<label class="mt-radio mt-radio-outline"><input data-opt="' + s_opt + '" type="radio" name="radio_' + field + '" value="' + val + '"> <p class="r_opt_name_' + s_opt + '">' + val + '</p><span></span></label>';
        });
        $('.radio_list_' + field).html(options);
        getPreview();
    });
    $(document).on('click', '.add_more_checkbox', function () {
        $(this).closest('.form_builder_field').css('height', 'auto');
        var field = $(this).attr('data-field');
        var option = generateField();
        $('.field_extra_info_' + field).append('<div data-opt="' + option + '" data-field="' + field + '" class="row checkbox_row_' + field + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="c_opt form-control"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="c_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_checkbox" data-field="' + field + '"></i><i class="margin-top-5 margin-left-5 fa fa-times-circle default_red fa-2x remove_more_checkbox" data-field="' + field + '"></i></div></div>');
        var options = '';
        $('.checkbox_row_' + field).each(function () {
            var opt = $(this).find('.c_opt').val();
            var val = $(this).find('.c_val').val();
            var s_opt = $(this).attr('data-opt');
            options += '<label class="mt-checkbox mt-checkbox-outline"><input data-opt="' + s_opt + '" name="checkbox_' + field + '" type="checkbox" value="' + val + '"> <p class="c_opt_name_' + s_opt + '">' + val + '</p><span></span></label>';
        });
        $('.checkbox_list_' + field).html(options);
        getPreview();
    });
    $(document).on('click', '.add_more_row_single_grid', function () {
        $(this).closest('.form_builder_field').css('height', 'auto');
        let field = $(this).attr('data-field');
        let newField = generateField();
        let rowSelectionsHtml = '';
        const tableBodyHtml = $(document).find(`tbody[data-field=${field}]`);
        const totalNumberOfColumnsMinusHeadingTile = Array.from(tableBodyHtml)[0].rows[0].cells.length - 1;
        for (let i = 0; i < totalNumberOfColumnsMinusHeadingTile; i++) {
            rowSelectionsHtml += '<td class="align_Vert_Middle"><div class="table_Cell"><input type="radio" name="radio_' + newField + '" value="Value" /></div></td>';
        }
        tableBodyHtml.append('<tr><th scope="row" class="thead-primary"><input class="form-control single-grid-row" type="text" name="" value="Value 1" /></th>' + rowSelectionsHtml + '</tr>')
        getPreview();
    })
    $(document).on('click', '.add_more_row_multi_grid', function () {
        $(this).closest('.form_builder_field').css('height', 'auto');
        let field = $(this).attr('data-field');
        let newField = generateField();
        let rowSelectionsHtml = ''
        const tableBodyHtml = $(document).find(`tbody[data-field=${field}]`);
        const totalNumberOfColumnsMinusHeadingTile = Array.from(tableBodyHtml)[0].rows[0].cells.length - 1;
        for (let i = 0; i < totalNumberOfColumnsMinusHeadingTile; i++) {
            rowSelectionsHtml += '<td class="align_Vert_Middle"><div class="table_Cell"><input type="checkbox" name="checkbox_' + newField + '" value="Value" /></div></td>';
        }
        tableBodyHtml.append('<tr><th scope="row" class="thead-primary"><input class="form-control multi-grid-row" type="text" name="" value="Value 1" /></th>' + rowSelectionsHtml +'</tr>')
        getPreview();
    })
    $(document).on('click', '.add_more_col_single_grid', function () {
        let field = $(this).attr('data-field');
        const tableHeadHtml = Array.from($(document).find(`thead[data-field=${field}]`)[0].rows)[0];
        const tableBodyRowsHtml = Array.from($(document).find(`tbody[data-field=${field}]`)[0].rows);
        $('<th scope="col"><input class="form-control single-grid-col" type="text" name="" value="Column 2" /></th>').insertBefore(Array.from(tableHeadHtml.cells)[Array.from(tableHeadHtml.cells).length - 1])
        tableBodyRowsHtml.forEach(row => {
            $(row).append('<td class="align_Vert_Middle"><div class="table_Cell"><input type="radio" name="radio_' + field + '" value="Value" /></div></td>')
        })
        getPreview();
    })
    $(document).on('click', '.add_more_col_multi_grid', function () {
        let field = $(this).attr('data-field');
        const tableHeadHtml = Array.from($(document).find(`thead[data-field=${field}]`)[0].rows)[0];
        const tableBodyRowsHtml = Array.from($(document).find(`tbody[data-field=${field}]`)[0].rows);
        $('<th scope="col"><input class="form-control multi-grid-col" type="text" name="" value="Column 2" /></th>').insertBefore(Array.from(tableHeadHtml.cells)[Array.from(tableHeadHtml.cells).length - 1])
        tableBodyRowsHtml.forEach(row => {
            $(row).append('<td class="align_Vert_Middle"><div class="table_Cell"><input type="checkbox" name="checkbox_' + field + '" value="Value" /></div></td>')
        })
        getPreview();
    })
    $(document).on('keyup', '.s_opt', function () {
        var op_val = $(this).val();
        var field = $(this).closest('.row').attr('data-field');
        var option = $(this).closest('.row').attr('data-opt');
        $('select[name=select_' + field + ']').find('option[data-opt=' + option + ']').html(op_val);
        getPreview();
    });
    $(document).on('keyup', '.s_val', function () {
        var op_val = $(this).val();
        var field = $(this).closest('.row').attr('data-field');
        var option = $(this).closest('.row').attr('data-opt');
        $('select[name=select_' + field + ']').find('option[data-opt=' + option + ']').val(op_val);
        getPreview();
    });
    $(document).on('keyup', '.r_opt', function () {
        var op_val = $(this).val();
        var field = $(this).closest('.row').attr('data-field');
        var option = $(this).closest('.row').attr('data-opt');
        $('.radio_list_' + field).find('.r_opt_name_' + option).html(op_val);
        getPreview();
    });
    $(document).on('keyup', '.r_val', function () {
        var op_val = $(this).val();
        var field = $(this).closest('.row').attr('data-field');
        var option = $(this).closest('.row').attr('data-opt');
        $('.radio_list_' + field).find('.r_opt_name_' + option).html(op_val);
        $('.radio_list_' + field).find('input[data-opt=' + option + ']').val(op_val);
        getPreview();
    });
    $(document).on('keyup', '.c_opt', function () {
        var op_val = $(this).val();
        var field = $(this).closest('.row').attr('data-field');
        var option = $(this).closest('.row').attr('data-opt');
        $('.checkbox_list_' + field).find('.c_opt_name_' + option).html(op_val);
        getPreview();
    });
    $(document).on('keyup', '.c_val', function () {
        var op_val = $(this).val();
        var field = $(this).closest('.row').attr('data-field');
        var option = $(this).closest('.row').attr('data-opt');
        $('.checkbox_list_' + field).find('.c_opt_name_' + option).html(op_val);
        $('.checkbox_list_' + field).find('input[data-opt=' + option + ']').val(op_val);
        getPreview();
    });
    $(document).on('click', '.edit_bal_textfield', function () {
        var field = $(this).attr('data-field');
        var el = $('.field_extra_info_' + field);
        el.html('<div class="form-group"><input type="text" name="label_' + field + '" class="form-control" placeholder="Enter Text Field Label"/></div><div class="mt-checkbox-list"><label class="mt-checkbox mt-checkbox-outline"><input name="req_' + field + '" type="checkbox" value="1"> Required<span></span></label></div>');
        getPreview();
    });
    $(document).on('click', '.remove_bal_field_', function (e) {
        e.preventDefault();

        const parentElement = $(this).parent().parent().parent().parent()[0];
        var parentField = parentElement.querySelector('.ref-to-prev-elem').id;
        var field = $(this).attr('data-field');
        const parentAddQuestionInputs = document.querySelectorAll(`input[name="selection-textfield ${parentField}"][data-field="${parentField}"]`);
        const currentChildrenQuestions = $.map(Array.from(document.querySelectorAll(`.pp_${parentField}`)).map(elem => $(elem.parentElement.parentElement.parentElement.parentElement).find(".form_output"))[0], (val, index) => { return [val] }).filter(res => res.dataset.field !== field).map(res_ => res_.dataset.type )
        if (currentChildrenQuestions.length <= 1) parentAddQuestionInputs.forEach(elem => elem.checked = false);

        $(this).closest('.li_' + field).hide('400', function () {
            $(this).remove();
            getPreview();
        });
    });
    $(document).on('click', '.remove_bal_field', function (e) {
        e.preventDefault();
        var field = $(this).attr('data-field');
        $(this).closest('.li_' + field).hide('400', function () {
            $(this).remove();
            getPreview();
        });
    });
    $(document).on('click', '.remove_more_select', function () {
        var field = $(this).attr('data-field');
        $(this).closest('.select_row_' + field).hide('400', function () {
            $(this).remove();
            var options = '';
            $('.select_row_' + field).each(function () {
                var opt = $(this).find('.s_opt').val();
                var val = $(this).find('.s_val').val();
                var s_opt = $(this).attr('data-opt');
                options += '<option data-opt="' + s_opt + '" value="' + val + '">' + opt + '</option>';
            });
            $('select[name=select_' + field + ']').html(options);
            getPreview();
        });
    });
    $(document).on('click', '.remove_more_radio', function () {
        var field = $(this).attr('data-field');
        $(this).closest('.radio_row_' + field).hide('400', function () {
            $(this).remove();
            var options = '';
            $('.radio_row_' + field).each(function () {
                var opt = $(this).find('.r_opt').val();
                var val = $(this).find('.r_val').val();
                var s_opt = $(this).attr('data-opt');
                options += '<label class="mt-radio mt-radio-outline"><input data-opt="' + s_opt + '" type="radio" name="radio_' + field + '" value="' + val + '"> <p class="r_opt_name_' + s_opt + '">' + opt + '</p><span></span></label>';
            });
            $('.radio_list_' + field).html(options);
            getPreview();
        });
    });
    $(document).on('click', '.remove_more_checkbox', function () {
        var field = $(this).attr('data-field');
        $(this).closest('.checkbox_row_' + field).hide('400', function () {
            $(this).remove();
            var options = '';
            $('.checkbox_row_' + field).each(function () {
                var opt = $(this).find('.c_opt').val();
                var val = $(this).find('.c_val').val();
                var s_opt = $(this).attr('data-opt');
                options += '<label class="mt-checkbox mt-checkbox-outline"><input data-opt="' + s_opt + '" name="checkbox_' + field + '" type="checkbox" value="' + val + '"> <p class="r_opt_name_' + s_opt + '">' + opt + '</p><span></span></label>';
            });
            $('.checkbox_list_' + field).html(options);
            getPreview();
        });
    });

    $(document).on('click', '.selection_', function (e) {
        var html;
        let field = e.target.getAttribute('data-field');
        const parentElement = $(e.target.parentElement.parentElement.parentElement);
        const prevSelectedItems = $.map(Array.from(document.querySelectorAll(`.pp_${field}`)).map(elem => $(elem.parentElement.parentElement.parentElement.parentElement).find(".form_output"))[0], (val, index) => { return [val] }).filter(res => res.dataset.field !== field).map(res_ => { 
            if (res_.dataset.type === "text") return "textfield"; 
            if (res_.dataset.type === "single_grid") return "singlegrid"; 
            if (res_.dataset.type === "multi_grid") return "multigrid"; 
            
            return res_.dataset.type 
        }).filter(item => item !== "heading");
        const currentChildrenFormOptions = Array.from($('.scratch___Options__Overlay.form_options').find("ul")[0].children);
        currentChildrenFormOptions.forEach(option => {
            if (prevSelectedItems.includes(option.classList[0].split("mini_")[1])) {
                option.classList.add("chosen")
                const formSelectionIcon = Array.from(Array.from(option.children)[0].children)[0];
                formSelectionIcon.classList.replace("fa-plus-circle", "fa-check-circle");
            }
        })
        // // removing previous hidden inputs
        // Array.from(parentElement.find('input')).forEach(input => { if(input.type === "hidden") input.remove() });

        // // removing previous child references
        // document.querySelectorAll(`.pp_${field}`).forEach(elem => {
        //     const paragParentElement = elem.parentElement.parentElement.parentElement;
            
        //     if ((paragParentElement.parentElement) && (paragParentElement.parentElement.classList.contains('form_builder_field'))) return paragParentElement.parentElement.remove();
            
        //     paragParentElement.remove();

        // });
        
        if (e.target.value === "answered") {
            html = '<input type="hidden" value="on" data-field=' + field +'>'
            
            parentElement.html(parentElement.html() + html)
            const inputSelected = Array.from(parentElement.find('.selection_')).find(input => input.value === "answered");
            if (inputSelected) inputSelected.checked = true;

            parentFieldRef = field;
            return $('.scratch___Options__Overlay.form_options').show();
        }

        html = '<input type="hidden" value="off" data-field=' + field +'>';
        parentElement.html(parentElement.html() + html)
        const inputSelected = Array.from(parentElement.find('.selection_')).find(input => input.value === "not answered");
        if (inputSelected) inputSelected.checked = true;

        parentFieldRef = field
        return $('.scratch___Options__Overlay.form_options').show();
    });

    $(document).on('click', '.text_piping_selection', function(e) {
        const textPipingInfoShownOnce = localStorage.getItem('textPipingInfoShown');
        if (!textPipingInfoShownOnce) $('.scratch___Options__Overlay.piping').show();

        getPreview();
    })

    $(document).on('click', '.randomisation_selection', function (e) {
        getPreview();
    })

    $(document).on('click', '.close__Form__Selection', function(e) {
        let closeFormOverlay = $('.scratch___Options__Overlay.close_Form');
        let field = e.target.dataset.field;
        let optionsListElem = closeFormOverlay.find('ul.close_Form_Options');
        let currentOptionsElems = Array.from($(document).find(`.mt-radio.mt-radio-outline`).find(`input[name=radio_${field}]`));
        let currentOptions = currentOptionsElems.map(option => option.value);
        let dataFieldsForCurrentOptions = currentOptionsElems.map(option => option.dataset.opt);
        let newOptionsListHtml = '';
        
        optionsListElem.empty();
        
        currentOptions.forEach((option, index) => {
            let singleListHtml = '<li class="close_Form_Option_Item" data-field="' + field + '"><span>' + option + '</span></li>';
            let foundCloseOption = currentCloseOptions.find(option => option === dataFieldsForCurrentOptions[index])
            if (foundCloseOption) {
                singleListHtml = '<li class="close_Form_Option_Item selected" data-field="' + dataFieldsForCurrentOptions[index] + '"><span>' + option + '</span></li>';
            } else {
                singleListHtml = '<li class="close_Form_Option_Item" data-field="' + dataFieldsForCurrentOptions[index] + '"><span>' + option + '</span></li>';
            }

            newOptionsListHtml += singleListHtml;
        })

        optionsListElem.append(newOptionsListHtml);
        closeFormFieldRef = field;

        closeFormOverlay.show();
    })

    $(document).on('click', '.close_Form_Option_Item', function(e) {
        const allOptions = Array.from($(document).find('.close_Form_Option_Item'));
        allOptions.forEach(option => option.classList.remove('selected'));

        const listItemSelected = Array.from($(e.target).closest('.close_Form_Option_Item'))[0];
        if (listItemSelected) listItemSelected.classList.add('selected');
    })

    $(document).on('click', '.scratch___Options__Overlay.close_Form .close_Form_Confirm_Btn', function (e) {
        let closeFormOverlay = $('.scratch___Options__Overlay.close_Form');
        let atLeastOneOptionSelected = Array.from($(document).find('.close_Form_Option_Item.selected'))[0];
        let optionsListElem = closeFormOverlay.find('ul.close_Form_Options');
        let closeFormInputCheckbox = Array.from($(document).find(`.close__Form__Selection[data-field=${closeFormFieldRef}]`))[0];
        
        if (!atLeastOneOptionSelected) return

        let fieldToAdd = atLeastOneOptionSelected.dataset.field;
        let optionFieldAlreadyAdded = currentCloseOptions.find(option => option === fieldToAdd);

        if (!optionFieldAlreadyAdded) currentCloseOptions.push(fieldToAdd);
        closeFormFieldRef = null;
        closeFormInputCheckbox.checked = true;
        optionsListElem.empty();
        closeFormOverlay.hide();

        getPreview();
    })

    $(document).on('click', '.scratch__Options__Container.form_options .form_bal_mini_textfield', function () {
        let labelTextContent = $(document).find(`input[name=label_${parentFieldRef}]`).val()
        let radioParentElem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find(`input[name=radio_${parentFieldRef}]`);
        let field = generateField();
        let isParentElemARadioFormItem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find('.row.li_row.form_output').attr('data-type');
        let html = '';

        // if (isParentElemARadioFormItem && isParentElemARadioFormItem === 'radio') {
            html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="text" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><input type="text" name="placeholder_' + field + '" data-field="' + field + '" class="form-control form_input_placeholder" placeholder="' + `${radioParentElem.val() ? radioParentElem.val() : "Placeholder"}` + '"/></div></div><div class="col-md-12"><div class="form-group"><label><input class="text_piping_selection" type="checkbox"></input> Add text piping</label></div></div></div>';
        // } else {
        //     html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="text" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><input type="text" name="placeholder_' + field + '" data-field="' + field + '" class="form-control form_input_placeholder" placeholder="' + `${radioParentElem.val() ? radioParentElem.val() : "Placeholder"}` + '"/></div></div></div>';
        // }
        let newHtml = $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
        
        // generate html referencing the previous question
        if (labelTextContent) $('.form_builder_area').append(newHtml);
        getPreview();
        parentFieldRef = null;
    });

    $(document).on('click', '.scratch__Options__Container.form_options .form_bal_mini_textarea', function () {
        let labelTextContent = $(document).find(`input[name=label_${parentFieldRef}]`).val()
        let radioParentElem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find(`input[name=radio_${parentFieldRef}]`);
        let field = generateField();
        let isParentElemARadioFormItem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find('.row.li_row.form_output').attr('data-type');
        let html = '';
        // if (isParentElemARadioFormItem && isParentElemARadioFormItem === 'radio') {
            html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="textarea" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><input type="text" name="placeholder_' + field + '" data-field="' + field + '" class="form-control form_input_placeholder" placeholder="' + `${radioParentElem.val() ? radioParentElem.val() : "Placeholder"}` + '"/></div><div class="col-md-12"><div class="form-group"><label><input class="text_piping_selection" type="checkbox"></input> Add text piping</label></div></div></div>';
        // } else {
            // html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="textarea" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><input type="text" name="placeholder_' + field + '" data-field="' + field + '" class="form-control form_input_placeholder" placeholder="' + `${radioParentElem.val() ? radioParentElem.val() : "Placeholder"}` + '"/></div></div>';
        // }
        let newHtml = $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
        
        // generate html referencing the previous question
        if (labelTextContent) $('.form_builder_area').append(newHtml);
        getPreview();
        parentFieldRef = null;
    });

    $(document).on('click', '.scratch__Options__Container.form_options .form_bal_mini_select', function () {
        let labelTextContent = $(document).find(`input[name=label_${parentFieldRef}]`).val()
        let radioParentElem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find(`input[name=radio_${parentFieldRef}]`);
        let field = generateField();
        var opt1 = generateField();
        let isParentElemARadioFormItem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find('.row.li_row.form_output').attr('data-type');
        let html = '';

        // if (isParentElemARadioFormItem && isParentElemARadioFormItem === 'radio') {
            html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr/><div class="row li_row form_output" data-type="select" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><select name="select_' + field + '" class="form-control"><option data-opt="' + opt1 + '" value="Value">Option</option></select></div></div></div><div class="row li_row"><div class="col-md-12"><div class="field_extra_info_' + field + '"><div data-field="' + field + '" class="row select_row_' + field + '" data-opt="' + opt1 + '"><div class="col-md-4"><div class="form-group"><input type="text" value="Option" class="s_opt form-control"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="s_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_select" data-field="' + field + '"></i></div></div></div></div></div><div class="col-md-12"><div class="form-group"><label><input class="text_piping_selection" type="checkbox"></input> Add text piping</label></div></div></div>';
        // } else {
            // html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr/><div class="row li_row form_output" data-type="select" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><select name="select_' + field + '" class="form-control"><option data-opt="' + opt1 + '" value="Value">Option</option></select></div></div></div><div class="row li_row"><div class="col-md-12"><div class="field_extra_info_' + field + '"><div data-field="' + field + '" class="row select_row_' + field + '" data-opt="' + opt1 + '"><div class="col-md-4"><div class="form-group"><input type="text" value="Option" class="s_opt form-control"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="s_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_select" data-field="' + field + '"></i></div></div></div></div></div></div>';
        // }
        let newHtml = $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
        
        // generate html referencing the previous question
        if (labelTextContent) $('.form_builder_area').append(newHtml);
        getPreview();
        parentFieldRef = null;
    });

    $(document).on('click', '.scratch__Options__Container.form_options .form_bal_mini_radio', function () {
        let labelTextContent = $(document).find(`input[name=label_${parentFieldRef}]`).val()
        let radioParentElem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find(`input[name=radio_${parentFieldRef}]`);
        let field = generateField();
        let opt1 = generateField();
        let isParentElemCheckbox = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find('.row.li_row.form_output').attr('data-type');
        let isParentElemARadioFormItem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find('.row.li_row.form_output').attr('data-type');
        let html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr/><div class="row li_row form_output" data-type="radio" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><div class="mt-radio-list radio_list_' + field + '"><label class="mt-radio mt-radio-outline"><input data-opt="' + opt1 + '" type="radio" name="radio_' + field + '" value="Value"> <p class="r_opt_name_' + opt1 + '">Option</p><span></span></label></div></div></div></div><div class="row li_row"><div class="col-md-12"><div class="field_extra_info_' + field + '"><div data-field="' + field + '" class="row radio_row_' + field + '" data-opt="' + opt1 + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="r_opt form-control" style="display: none;"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="r_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_radio" data-field="' + field + '"></i></div></div></div></div></div></div>';
        
        // show text piping and close options
        // if (isParentElemARadioFormItem && isParentElemARadioFormItem === 'radio') {
            html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr/><div class="row li_row form_output" data-type="radio" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><div class="mt-radio-list radio_list_' + field + '"><label class="mt-radio mt-radio-outline"><input data-opt="' + opt1 + '" type="radio" name="radio_' + field + '" value="Value"> <p class="r_opt_name_' + opt1 + '">Option</p><span></span></label></div></div></div></div><div class="row li_row"><div class="col-md-12"><div class="field_extra_info_' + field + '"><div data-field="' + field + '" class="row radio_row_' + field + '" data-opt="' + opt1 + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="r_opt form-control" style="display: none;"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="r_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_radio" data-field="' + field + '"></i></div></div></div></div></div><div class="row li_row"><div class="col-md-12"><div class="form-group"><label><input class="text_piping_selection" type="checkbox"></input> Add text piping</label></div></div></div><div class="row li_row"><div class="col-md-12"><label><input type="checkbox" data-field="' + field + '" class="close__Form__Selection"></input> Close form if option selected</label></div><div class="col-md-12"><div class="form-group"><label><input class="randomisation_selection" type="checkbox"></input> Add randomisation</label></div></div></div></div>';
        // }
        
        // option to populate options with parent checkbox selected items
        if (isParentElemCheckbox && isParentElemARadioFormItem === 'checkbox') {
            html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr/><div class="row li_row form_output" data-type="radio" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><div class="mt-checkbox-list checkbox_list_'+ field +'"><label class="mt-checkbox mt-checkbox-outline child_"><input type="checkbox" style="margin-right: 1.2%;" data-field=' + field +'></input>Loop through parent selected options</label></div></div><div class="form-group"><div class="mt-radio-list radio_list_' + field + '"><label class="mt-radio mt-radio-outline"><input data-opt="' + opt1 + '" type="radio" name="radio_' + field + '" value="Value"> <p class="r_opt_name_' + opt1 + '">Option</p><span></span></label></div></div></div></div><div class="row li_row"><div class="col-md-12"><div class="field_extra_info_' + field + '"><div data-field="' + field + '" class="row radio_row_' + field + '" data-opt="' + opt1 + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="r_opt form-control" style="display: none;"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="r_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_radio" data-field="' + field + '"></i></div></div></div></div></div><div class="col-md-12"><div class="form-group"><label><input class="randomisation_selection" type="checkbox"></input> Add randomisation</label></div></div></div>';
        }
        
        let newHtml = $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
        
        // generate html referencing the previous question
        if (labelTextContent) $('.form_builder_area').append(newHtml);
        getPreview();
        parentFieldRef = null;
    });

    $(document).on('click', '.scratch__Options__Container.form_options .form_bal_mini_checkbox', function () {
        let labelTextContent = $(document).find(`input[name=label_${parentFieldRef}]`).val()
        let radioParentElem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find(`input[name=radio_${parentFieldRef}]`);
        let field = generateField();
        let opt1 = generateField();
        let isParentElemARadioFormItem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find('.row.li_row.form_output').attr('data-type');
        let html = '';

        // if (isParentElemARadioFormItem && isParentElemARadioFormItem === 'radio') {
            html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr/><div class="row li_row form_output" data-type="checkbox" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><div class="mt-checkbox-list checkbox_list_' + field + '"><label class="mt-checkbox mt-checkbox-outline"><input data-opt="' + opt1 + '" type="checkbox" name="checkbox_' + field + '" value="Value"> <p class="c_opt_name_' + opt1 + '">Option</p><span></span></label></div></div></div></div><div class="row li_row"><div class="col-md-12"><div class="field_extra_info_' + field + '"><div data-field="' + field + '" class="row checkbox_row_' + field + '" data-opt="' + opt1 + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="c_opt form-control"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="c_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_checkbox" data-field="' + field + '"></i></div></div></div></div></div><div class="col-md-12"><div class="form-group"><label><input class="text_piping_selection" type="checkbox"></input> Add text piping</label></div></div><div class="col-md-12"><div class="form-group"><label><input class="randomisation_selection" type="checkbox"></input> Add randomisation</label></div></div></div>';    
        // } else {
            // html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr/><div class="row li_row form_output" data-type="checkbox" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><div class="mt-checkbox-list checkbox_list_' + field + '"><label class="mt-checkbox mt-checkbox-outline"><input data-opt="' + opt1 + '" type="checkbox" name="checkbox_' + field + '" value="Value"> <p class="c_opt_name_' + opt1 + '">Option</p><span></span></label></div></div></div></div><div class="row li_row"><div class="col-md-12"><div class="field_extra_info_' + field + '"><div data-field="' + field + '" class="row checkbox_row_' + field + '" data-opt="' + opt1 + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="c_opt form-control"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="c_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_checkbox" data-field="' + field + '"></i></div></div></div></div></div></div>';
        // }
        let newHtml = $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
        
        // generate html referencing the previous question
        if (labelTextContent) $('.form_builder_area').append(newHtml);
        getPreview();
        parentFieldRef = null;
    });

    $(document).on('click', '.scratch__Options__Container.form_options .form_bal_mini_number', function () {
        let labelTextContent = $(document).find(`input[name=label_${parentFieldRef}]`).val()
        let radioParentElem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find(`input[name=radio_${parentFieldRef}]`);
        let field = generateField();
        let isParentElemARadioFormItem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find('.row.li_row.form_output').attr('data-type');
        let html = '';

        // if (isParentElemARadioFormItem && isParentElemARadioFormItem === 'radio') {
            html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="number" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><input type="text" name="placeholder_' + field + '" data-field="' + field + '" class="form-control form_input_placeholder" placeholder="' + `${radioParentElem.val() ? radioParentElem.val() : "Placeholder"}` + '"/></div><div class="col-md-12"><div class="form-group"><label><input class="text_piping_selection" type="checkbox"></input> Add text piping</label></div></div></div>'
        // } else {
            // html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="number" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Label" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><input type="text" name="placeholder_' + field + '" data-field="' + field + '" class="form-control form_input_placeholder" placeholder="' + `${radioParentElem.val() ? radioParentElem.val() : "Placeholder"}` + '"/></div></div>'
        // }
        let newHtml = $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
        
        // generate html referencing the previous question
        if (labelTextContent) $('.form_builder_area').append(newHtml);
        getPreview();
        parentFieldRef = null;
    });

    $(document).on('click', '.scratch__Options__Container.form_options .form_bal_mini_range', function () {
        let labelTextContent = $(document).find(`input[name=label_${parentFieldRef}]`).val()

        let field = generateField();
        let isParentElemARadioFormItem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find('.row.li_row.form_output').attr('data-type');
        let html = '';

        // if (isParentElemARadioFormItem && isParentElemARadioFormItem === 'radio') {
            html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="range" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Rating title" data-field="' + field + '"/></div></div><div class="col-md-12"><div class="form-group"><label><input class="text_piping_selection" type="checkbox"></input> Add text piping</label></div></div></div>';
        // } else {
            // html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button type="button" class="btn btn-primary btn-sm remove_bal_field_ pull-right" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div></div><hr/><div class="row li_row form_output" data-type="range" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input type="text" name="label_' + field + '" class="form-control form_input_label" value="Rating title" data-field="' + field + '"/></div></div></div>';
        // }
        let newHtml = $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
        
        // generate html referencing the previous question
        if (labelTextContent) $('.form_builder_area').append(newHtml);
        getPreview();
        parentFieldRef = null;
    });

    $(document).on('click', '.scratch__Options__Container.form_options .form_bal_mini_singlegrid', function () {
        let labelTextContent = $(document).find(`input[name=label_${parentFieldRef}]`).val()
        let field = generateField();
        let field1 = generateField();
        let isParentElemARadioFormItem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find('.row.li_row.form_output').attr('data-type');
        let html = '';

        // if (isParentElemARadioFormItem && isParentElemARadioFormItem === 'radio') {
            html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button class="btn btn-primary btn-sm remove_bal_field_ pull-right" type="button" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr /><div class="row li_row form_output" data-type="single_grid" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input class="form-control form_input_label" type="text" name="label_' + field + '" value="Label" data-field="' + field + '" /></div><div class="form-group table-responsive"><table class="table table-bordered table-hover"><thead class="thead-primary" data-field="' + field + '"><tr><th></th><th scope="col"><input class="form-control single-grid-col" type="text" name="" value="Column 1" /></th><th class="white_Bg align_Vert_Middle"><div class="table__Cell"><i class="fa fa-plus-circle pull-right add_more_col_single_grid" data-field="' + field + '" /></div></th></tr></thead><tbody class="white_Bg" data-field="' + field + '"><tr><th scope="row" class="thead-primary"><input class="form-control single-grid-row" type="text" name="" value="Value 1" /></th><td class="align_Vert_Middle"><div class="table_Cell"><input type="radio" name="radio_' + field1 + '" value="Value" /></div></td></tr></tbody></table></div></div></div><div class="row li_row"><div class="col-md-6"><p class="new_Row_Item"><span>Add new row</span><i class="fa fa-plus-circle pull-right add_more_row_single_grid" data-field="' + field + '" /></p></div></div><div class="col-md-12"><div class="form-group"><label><input class="text_piping_selection" type="checkbox"></input> Add text piping</label></div></div></div></div>'
        // } else {
            // html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button class="btn btn-primary btn-sm remove_bal_field_ pull-right" type="button" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr /><div class="row li_row form_output" data-type="single_grid" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input class="form-control form_input_label" type="text" name="label_' + field + '" value="Label" data-field="' + field + '" /></div><div class="form-group table-responsive"><table class="table table-bordered table-hover"><thead class="thead-primary" data-field="' + field + '"><tr><th></th><th scope="col"><input class="form-control single-grid-col" type="text" name="" value="Column 1" /></th><th class="white_Bg align_Vert_Middle"><div class="table__Cell"><i class="fa fa-plus-circle pull-right add_more_col_single_grid" data-field="' + field + '" /></div></th></tr></thead><tbody class="white_Bg" data-field="' + field + '"><tr><th scope="row" class="thead-primary"><input class="form-control single-grid-row" type="text" name="" value="Value 1" /></th><td class="align_Vert_Middle"><div class="table_Cell"><input type="radio" name="radio_' + field1 + '" value="Value" /></div></td></tr></tbody></table></div></div></div><div class="row li_row"><div class="col-md-6"><p class="new_Row_Item"><span>Add new row</span><i class="fa fa-plus-circle pull-right add_more_row_single_grid" data-field="' + field + '" /></p></div></div></div></div>'
        // }
        let newHtml = $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
        
        // generate html referencing the previous question
        if (labelTextContent) $('.form_builder_area').append(newHtml);
        parentFieldRef = null;
        getPreview();
    });

    $(document).on('click', '.scratch__Options__Container.form_options .form_bal_mini_multigrid', function () {
        let labelTextContent = $(document).find(`input[name=label_${parentFieldRef}]`).val()
        let field = generateField();
        let field1 = generateField();
        let isParentElemARadioFormItem = $(document).find(`.li_${parentFieldRef}.form_builder_field`).find('.row.li_row.form_output').attr('data-type');
        let html = '';

        // if (isParentElemARadioFormItem && isParentElemARadioFormItem === 'radio') {
            html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button class="btn btn-primary btn-sm remove_bal_field_ pull-right" type="button" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr /><div class="row li_row form_output" data-type="multi_grid" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input class="form-control form_input_label" type="text" name="label_' + field + '" value="Label" data-field="' + field + '" /></div><div class="form-group table-responsive"><table class="table table-bordered table-hover"><thead class="thead-primary" data-field="' + field + '"><tr><th></th><th scope="col"><input class="form-control multi-grid-col" type="text" name="" value="Column 1" /></th><th class="white_Bg align_Vert_Middle"><div class="table__Cell"><i class="fa fa-plus-circle pull-right add_more_col_multi_grid" data-field="' + field + '" /></div></th></tr></thead><tbody class="white_Bg" data-field="' + field + '"><tr><th scope="row" class="thead-primary"><input class="form-control multi-grid-row" type="text" name="" value="Value 1" /></th><td class="align_Vert_Middle"><div class="table_Cell"><input type="checkbox" name="checkbox_' + field1 + '" value="Value" /></div></td></tr></tbody></table></div></div></div><div class="row li_row"><div class="col-md-6"><p class="new_Row_Item"><span>Add new row</span><i class="fa fa-plus-circle pull-right add_more_row_multi_grid" data-field="' + field + '" /></p></div></div><div class="col-md-12"><div class="form-group"><label><input class="text_piping_selection" type="checkbox"></input> Add text piping</label></div></div></div></div>'
        // } else {
            // html = '<div class="all_div"><div class="row li_row"><div class="col-md-12"><button class="btn btn-primary btn-sm remove_bal_field_ pull-right" type="button" data-field="' + field + '"><i class="fa fa-times"></i></button></div></div><hr /><div class="row li_row form_output" data-type="multi_grid" data-field="' + field + '"><div class="col-md-12"><p class="ref-to-prev-elem pp_'+ parentFieldRef + '" id=' + parentFieldRef +'>Ref to: ' + labelTextContent + '</p><div class="form-group"><input class="form-control form_input_label" type="text" name="label_' + field + '" value="Label" data-field="' + field + '" /></div><div class="form-group table-responsive"><table class="table table-bordered table-hover"><thead class="thead-primary" data-field="' + field + '"><tr><th></th><th scope="col"><input class="form-control multi-grid-col" type="text" name="" value="Column 1" /></th><th class="white_Bg align_Vert_Middle"><div class="table__Cell"><i class="fa fa-plus-circle pull-right add_more_col_multi_grid" data-field="' + field + '" /></div></th></tr></thead><tbody class="white_Bg" data-field="' + field + '"><tr><th scope="row" class="thead-primary"><input class="form-control multi-grid-row" type="text" name="" value="Value 1" /></th><td class="align_Vert_Middle"><div class="table_Cell"><input type="checkbox" name="checkbox_' + field1 + '" value="Value" /></div></td></tr></tbody></table></div></div></div><div class="row li_row"><div class="col-md-6"><p class="new_Row_Item"><span>Add new row</span><i class="fa fa-plus-circle pull-right add_more_row_multi_grid" data-field="' + field + '" /></p></div></div></div></div>'
        // }

        let newHtml = $('<div>').addClass('li_' + field + ' form_builder_field').html(html);
        
        // generate html referencing the previous question
        if (labelTextContent) $('.form_builder_area').append(newHtml);
        parentFieldRef = null;
        getPreview();
    });

    $(document).on('click', '.scratch__Options__Container.form_options .form__Close__Icon', function (e) {
        const addChildInputElements = Array.from($(document).find(`.form-check-input.form_input_req.selection_[data-field=${parentFieldRef}]`));
        const currentChildrenQuestions = $.map(Array.from(document.querySelectorAll(`.pp_${parentFieldRef}`)).map(elem => $(elem.parentElement.parentElement.parentElement.parentElement).find(".form_output"))[0], (val, index) => { return [val] }).filter(res => res.dataset.field !== parentFieldRef).map(res_ => res_.dataset.type )
        if (currentChildrenQuestions.length < 1) {
            addChildInputElements.forEach(elem => elem.checked = false);
        }
        parentFieldRef = null;
        return $('.scratch___Options__Overlay.form_options').hide();
    })

    $(document).on('click', '.scratch__Options__Container.text__Piping__Info .form__Close__Icon', function (e) {
        localStorage.setItem('textPipingInfoShown', true);
        return $('.scratch___Options__Overlay.piping').hide();
    })

    $(document).on('click', '.scratch__Options__Container.close_Form_Info .form__Close__Icon', function (e) {
        let allOptions = Array.from($(document).find('.close_Form_Option_Item'));
        let closeFormInputCheckbox = Array.from($(document).find(`.close__Form__Selection[data-field=${closeFormFieldRef}]`))[0];
        let optionsListElem = $('.scratch___Options__Overlay.close_Form').find('ul.close_Form_Options');
        let atLeastOneOptionSelected = Array.from($(document).find('.close_Form_Option_Item.selected'))[0];
        
        allOptions.forEach(option => option.classList.remove('selected'));
        closeFormFieldRef = null;
        
        if (!atLeastOneOptionSelected) {
            closeFormInputCheckbox.checked = false;
        } else {
            closeFormInputCheckbox.checked = true;
        }

        optionsListElem.empty();
        getPreview();
        
        return $('.scratch___Options__Overlay.close_Form').hide();
    })

    $(document).on('change', '.select_file_type', function (e) {
        let field = e.target.dataset.field;

        const outputInputFileElem = $(document).find(`.preview .form-group input[type="file"][data-field=${field}]`);
        if (e.target.value === "photo") return outputInputFileElem.attr("accept", "image/png, image/jpeg, image/jpg");
        if (e.target.value === "sound") return outputInputFileElem.attr("accept", ".mp3,audio/*");
        if (e.target.value === "video") return outputInputFileElem.attr("accept", ".mp4,video/*");
    });

    $(document).on('change', '.form_input_external_file_upload', function(e) {
        let field = e.target.dataset.field;
        let parentElem = e.target.parentElement.parentElement.parentElement.parentElement;
        let isCheckBoxElement = $(parentElem).find(".mt-checkbox.mt-checkbox-outline input[type='checkbox']");
        let isRadioElement = $(parentElem).find(".mt-radio.mt-radio-outline input[type='radio']");

        // creating a new file reader object to read the text file uploaded
        let fileReader = new FileReader();
        fileReader.readAsText(e.target.files[0], "UTF-8");

        fileReader.onload = (event) => {
            console.log("file passed ->", event.target.result.split("\n"));
            
            let optionsPassed = event.target.result.split("\n");
            
            if (isCheckBoxElement) {                
                $(this).closest('.form_builder_field').css('height', 'auto');
                let option = generateField();
                let options = '';
                
                optionsPassed.forEach(optionPassed => {
                    $('.checkbox_row_' + field).each(function () {
                        var s_opt = $(this).attr('data-opt');
                        options += '<label class="mt-checkbox mt-checkbox-outline"><input data-opt="' + s_opt + '" name="checkbox_' + field + '" type="checkbox" value="' + optionPassed + '"> <p class="c_opt_name_' + s_opt + '">' + optionPassed + '</p><span></span></label>';
                    });
                })
                
                // adding a new first checkbox
                $('.field_extra_info_' + field).append('<div data-opt="' + option + '" data-field="' + field + '" class="row checkbox_row_' + field + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="c_opt form-control"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="' + optionsPassed[0] +'" class="c_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_checkbox" data-field="' + field + '"></i></div></div>');
                
                optionsPassed.slice(1).forEach(optionPassed => $('.field_extra_info_' + field).append('<div data-opt="' + option + '" data-field="' + field + '" class="row checkbox_row_' + field + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="c_opt form-control"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="' + optionPassed +'" class="c_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_checkbox" data-field="' + field + '"></i><i class="margin-top-5 margin-left-5 fa fa-times-circle default_red fa-2x remove_more_checkbox" data-field="' + field + '"></i></div></div>'));
                
                $('.checkbox_list_' + field).html(options);
                getPreview();
                
                // removing the previous first checkbox
                $(parentElem).find(`.field_extra_info_${field}`).children().first().get()[0].remove();
            }

            if (isRadioElement) {
                $(this).closest('.form_builder_field').css('height', 'auto');
                let option = generateField();
                let options = '';
                
                $('.field_extra_info_' + field).append('<div data-opt="' + option + '" data-field="' + field + '" class="row radio_row_' + field + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="r_opt form-control" style="display: none;"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="r_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_radio" data-field="' + field + '"></i><i class="margin-top-5 margin-left-5 fa fa-times-circle default_red fa-2x remove_more_radio" data-field="' + field + '"></i></div></div>');
        
                optionsPassed.forEach(optionPassed => {
                    $('.radio_row_' + field).each(function () {
                        var s_opt = $(this).attr('data-opt');
                        options += '<label class="mt-radio mt-radio-outline"><input data-opt="' + s_opt + '" type="radio" name="radio_' + field + '" value="' + optionPassed + '"> <p class="r_opt_name_' + s_opt + '">' + optionPassed + '</p><span></span></label>';
                    });
                })

                $('.radio_list_' + field).html(options);
                getPreview();

                // removing the previous first radio input
                $(parentElem).find(`.field_extra_info_${field}`).children().last().get()[0].remove();
            }
        }
        fileReader.onerror = (e) => {
            console.log("An error occured while trying to read the contents of your file");
        }
    })

    $(document).on('keyup', '.form_input_button_class', function () {
        getPreview();
        updateChildRefs();
    });
    $(document).on('keyup', '.form_input_button_value', function () {
        getPreview();
        updateChildRefs();
    });
    $(document).on('change', '.form_input_req', function () {
        getPreview();
        updateChildRefs();
    });
    $(document).on('keyup', '.form_input_placeholder', function () {
        getPreview();
        updateChildRefs();
    });
    $(document).on('keyup', '.form_input_label', function () {
        getPreview();
        updateChildRefs();
    });
    $(document).on('keyup', '.form_input_name', function () {
        getPreview();
        updateChildRefs();
    });
    $(document).on('keyup', '.single-grid-col', function () {
        getPreview();
        updateChildRefs();
    })
    $(document).on('keyup', '.single-grid-row', function () {
        getPreview();
        updateChildRefs();
    })
    $(document).on('keyup', '.multi-grid-col', function () {
        getPreview();
        updateChildRefs();
    })
    $(document).on('keyup', '.multi-grid-row', function () {
        getPreview();
        updateChildRefs();
    })
    $(document).on('click', '.mt-radio.mt-radio-outline', function () {
        getPreview();
        updateChildRefs();
    });
    $(document).on('change', '.mt-checkbox.mt-checkbox-outline.child_ input[type=checkbox]', function (e) {
        let field = $(this).data('field');
        let radioOptionsText = Array.from($(document).find(`input[name=radio_${field}][type=radio]`));
        let currentValueOptions = Array.from($(document).find(`.row.radio_row_${field}`));
        let option = generateField();
        let options = '';
        let parentElement = $(this).parent().parent().parent().parent().parent().parent()
        let applyRandomisationInput = Array.from(parentElement.find('.randomisation_selection'))[0];

        currentValueOptions.forEach(optionElem => { optionElem.remove() });
        
        if (e.target.checked) {
            e.target.setAttribute('use-parent-options', true);
            
            radioOptionsText.forEach(elem => elem.parentElement.remove() );
            currentValueOptions.forEach(optionElem => { optionElem.remove() });
            if (applyRandomisationInput) {
                applyRandomisationInput.parentElement.parentElement.remove();
                applyRandomisationInput.parentElement.remove();
                applyRandomisationInput.remove();
            }
            
            $('.field_extra_info_' + field).append('<div data-opt="' + option + '" data-field="' + field + '" class="row radio_row_' + field + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="r_opt form-control" style="display: none;"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" style="display: none;" value="Parent selected options will be displayed" class="r_val form-control"/></div></div></div>');
            $('.radio_row_' + field).each(function () {
                var opt = $(this).find('.r_opt').val();
                var val = $(this).find('.r_val').val();
                var s_opt = $(this).attr('data-opt');
                options += '<label class="mt-radio mt-radio-outline"><input data-opt="' + s_opt + '" type="radio" disabled="true" checked="true" name="radio_' + field + '" value="' + val + '"> <p class="r_opt_name_' + s_opt + '">' + val + '</p><span></span></label>';
            });

        } else {
            e.target.setAttribute('use-parent-options', false);

            $('.field_extra_info_' + field).append('<div data-opt="' + option + '" data-field="' + field + '" class="row radio_row_' + field + '"><div class="col-md-4" style="display: none;"><div class="form-group"><input type="text" value="Option" class="r_opt form-control" style="display: none;"/></div></div><div class="col-md-4"><div class="form-group"><input type="text" value="Value" class="r_val form-control"/></div></div><div class="col-md-4"><i class="margin-top-5 fa fa-plus-circle fa-2x default_blue add_more_radio" data-field="' + field + '"></i></div></div>');
            $('.radio_row_' + field).each(function () {
                var opt = $(this).find('.r_opt').val();
                var val = $(this).find('.r_val').val();
                var s_opt = $(this).attr('data-opt');
                options += '<label class="mt-radio mt-radio-outline"><input data-opt="' + s_opt + '" type="radio" name="radio_' + field + '" value="' + val + '"> <p class="r_opt_name_' + s_opt + '">' + val + '</p><span></span></label>';
            });

            parentElement.append('<div class="col-md-12"><div class="form-group"><label><input class="randomisation_selection" type="checkbox"></input> Add randomisation</label></div></div>')
        }

        $('.radio_list_' + field).html(options);
        getPreview();
    });

    function generateField() {
        return Math.floor(Math.random() * (100000 - 1 + 1) + 57);
    }
    function updateChildRefs() {
        document.querySelectorAll('p.ref-to-prev-elem').forEach(elem => {
            let currentLabelTextContent = $(document).find(`input[name=label_${elem.id}]`).val();
            let radioParentElem = Array.from($(document).find(`.li_${elem.id}.form_builder_field`).find(`input[name=radio_${elem.id}]`)).find(option => option.checked);
            
            if (radioParentElem) {
                // console.log(radioParentElem)
                // console.log(elem)
                return elem.innerText = "Ref to: " + radioParentElem.value;
            }
            
            elem.innerText = "Ref to: " + currentLabelTextContent;
        })
    }
    function getPreview(plain_html = '') {
        var el = $('.form_builder_area .form_output');
        var html = '';
        el.each(function () {
            var data_type = $(this).attr('data-type');
            //var field = $(this).attr('data-field');
            var label = $(this).find('.form_input_label').val();
            var name = $(this).find('.form_input_name').val();
            if (data_type === 'text') {
                var placeholder = $(this).find('.form_input_placeholder').val();
                var field = $(this).data('field');
                var parentField = null;
                var checkboxes = Array.from($(this).find('.selection_'));
                var child = false;
                var hasChild = false;
                var showChildValue = null;
                var hasTextPipingInput = Array.from($(this).find('.text_piping_selection'))[0];
                var hasTextPiping = false;
                const hasChildQuestion = checkboxes.find(box => box.checked);
                if (hasChildQuestion) {
                    hasChild = true;
                    showChildValue = hasChildQuestion.value;
                }
                if (checkboxes.length === 0) {
                    child = true;
                    parentField = $(this).find('.ref-to-prev-elem').attr('id');
                    if (hasTextPipingInput && hasTextPipingInput.checked) hasTextPiping = true
                    return html += '<div class="form-group text"><label class="control-label">' + label + '</label><input type="text" name="' + name + '" placeholder="' + placeholder + '" class="form-control" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field=' + field + ' data-parent-field=' + parentField +' data-has-text-piping=' + hasTextPiping + '></div>';
                };

                html += '<div class="form-group text"><label class="control-label">' + label + '</label><input type="text" name="' + name + '" placeholder="' + placeholder + '" class="form-control" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field=' + field + ' data-show-child-value=' + showChildValue + '></div>';
            }
            if (data_type === 'number') {
                let placeholder = $(this).find('.form_input_placeholder').val();
                let field = $(this).data('field');
                let parentField = null;
                let checkboxes = Array.from($(this).find('.selection_'));
                let child = false;
                let hasChild = false;
                let showChildValue = null;
                let hasTextPipingInput = Array.from($(this).find('.text_piping_selection'))[0];
                let hasTextPiping = false;
                const hasChildQuestion = checkboxes.find(box => box.checked);

                if (hasChildQuestion) {
                    hasChild = true;
                    showChildValue = hasChildQuestion.value;
                }
                if (checkboxes.length === 0) {
                    child = true;
                    parentField = $(this).find('.ref-to-prev-elem').attr('id');
                    if (hasTextPipingInput && hasTextPipingInput.checked) hasTextPiping = true
                    
                    return html += '<div class="form-group number"><label class="control-label">' + label + '</label><input type="number" name="' + name + '" placeholder="' + placeholder + '" class="form-control" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field=' + field + ' data-parent-field=' + parentField + ' data-has-text-piping=' + hasTextPiping + '></div>';
                }
                
                html += '<div class="form-group number"><label class="control-label">' + label + '</label><input type="number" name="' + name + '" placeholder="' + placeholder + '" class="form-control" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field=' + field + ' data-show-child-value=' + showChildValue +'></div>';
            }
            if (data_type === 'email') {
                let placeholder = $(this).find('.form_input_placeholder').val();
                let field = $(this).data('field');
                let parentField = null;
                let checkboxes = Array.from($(this).find('.selection_'));
                let child = false;
                let hasChild = false;
                let showChildValue = null;
                let hasTextPipingInput = Array.from($(this).find('.text_piping_selection'))[0];
                let hasTextPiping = false;
                const hasChildQuestion = checkboxes.find(box => box.checked);

                if (hasChildQuestion) {
                    hasChild = true;
                    showChildValue = hasChildQuestion.value;
                }
                if (checkboxes.length === 0) {
                    child = true;
                    parentField = $(this).find('.ref-to-prev-elem').attr('id');
                    if (hasTextPipingInput && hasTextPipingInput.checked) hasTextPiping = true

                    return html += '<div class="form-group"><label class="control-label">' + label + '</label><input type="email" name="' + name + '" placeholder="' + placeholder + '" class="form-control" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field=' + field +' data-parent-field=' + parentField +' data-has-text-piping=' + hasTextPiping + '></div>';
                }
                
                html += '<div class="form-group"><label class="control-label">' + label + '</label><input type="email" name="' + name + '" placeholder="' + placeholder + '" class="form-control" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field=' + field +' data-show-child-value=' + showChildValue + '></div>';
            }
            if (data_type === 'password') {
                let placeholder = $(this).find('.form_input_placeholder').val();
                let field = $(this).data('field');
                let parentField = null;
                let checkboxes = Array.from($(this).find('.selection_'));
                let child = false;
                let hasChild = false;
                let showChildValue = null;
                let hasTextPipingInput = Array.from($(this).find('.text_piping_selection'))[0];
                let hasTextPiping = false;
                const hasChildQuestion = checkboxes.find(box => box.checked);

                if (hasChildQuestion) {
                    hasChild = true;
                    showChildValue = hasChildQuestion.value;
                }
                if (checkboxes.length === 0) {
                    child = true;
                    parentField = $(this).find('.ref-to-prev-elem').attr('id');
                    if (hasTextPipingInput && hasTextPipingInput.checked) hasTextPiping = true
                    
                    return html += '<div class="form-group"><label class="control-label">' + label + '</label><input type="password" name="' + name + '" placeholder="' + placeholder + '" class="form-control" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field=' + field + ' data-parent-field=' + parentField + ' data-has-text-piping=' + hasTextPiping + '></div>';
                }
                
                html += '<div class="form-group"><label class="control-label">' + label + '</label><input type="password" name="' + name + '" placeholder="' + placeholder + '" class="form-control" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field=' + field + ' data-show-child-value=' + showChildValue + '></div>';
            }
            if (data_type === 'textarea') {
                let placeholder = $(this).find('.form_input_placeholder').val();
                let field = $(this).data('field');
                let parentField = null;
                let checkboxes = Array.from($(this).find('.selection_'));
                let child = false;
                let hasChild = false;
                let showChildValue = null;
                let hasTextPipingInput = Array.from($(this).find('.text_piping_selection'))[0];
                let hasTextPiping = false;
                const hasChildQuestion = checkboxes.find(box => box.checked);

                if (hasChildQuestion) {
                    hasChild = true;
                    showChildValue = hasChildQuestion.value;
                }
                if (checkboxes.length === 0) {
                    child = true;
                    parentField = $(this).find('.ref-to-prev-elem').attr('id');
                    if (hasTextPipingInput && hasTextPipingInput.checked) hasTextPiping = true
                    
                    return html += '<div class="form-group textarea"><label class="control-label">' + label + '</label><textarea rows="5" name="' + name + '" placeholder="' + placeholder + '" class="form-control" data-has-child="' + hasChild + '" data-is-child="' + child + '" data-field="' + field + '" data-parent-field="' + parentField + '" data-has-text-piping="' + hasTextPiping + '"></textarea></div>';
                }
                
                html += '<div class="form-group textarea"><label class="control-label">' + label + '</label><textarea rows="5" name="' + name + '" placeholder="' + placeholder + '" class="form-control" data-has-child="' + hasChild + '" data-is-child="' + child + '" data-field="' + field + '" data-show-child-value="' + showChildValue + '"></textarea></div>';
            }
            if (data_type === 'date') {
                let field = $(this).data('field');
                let checkboxes = Array.from($(this).find('.selection_'));
                let child = false;
                let hasChild = false;
                let showChildValue = null;
                const hasChildQuestion = checkboxes.find(box => box.checked);

                if (hasChildQuestion) {
                    hasChild = true;
                    showChildValue = hasChildQuestion.value;
                }
                if (checkboxes.length === 0) child = true;
                
                html += '<div class="form-group"><label class="control-label">' + label + '</label><input type="date" name="' + name + '" class="form-control" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field=' + field + ' data-show-child-value=' + showChildValue +'></div>';
            }
            if (data_type === 'button') {
                var btn_class = $(this).find('.form_input_button_class').val();
                var btn_value = $(this).find('.form_input_button_value').val();
                html += '<button name="' + name + '" type="submit" class="' + btn_class + '">' + btn_value + '</button>';
            }
            if (data_type === 'select') {
                var option_html = '';
                let field = $(this).data('field');
                let parentField = null;
                let checkboxes = Array.from($(this).parent().find('.selection_'));
                let child = false;
                let hasChild = false;
                let showChildValue = null;
                let hasTextPipingInput = Array.from($(this).parent().find('.text_piping_selection'))[0];
                let hasTextPiping = false;
                const hasChildQuestion = checkboxes.find(box => box.checked);

                if (hasChildQuestion) {
                    hasChild = true;
                    showChildValue = hasChildQuestion.value;
                }

                $(this).find('select option').each(function () {
                    var option = $(this).html();
                    var value = $(this).val();
                    option_html += '<option value="' + value + '">' + option + '</option>';
                });

                if (checkboxes.length === 0) {
                    child = true;
                    parentField = $(this).parent().find('.ref-to-prev-elem').attr('id');
                    if (hasTextPipingInput && hasTextPipingInput.checked) hasTextPiping = true

                    return html += '<div class="form-group select"><input type="hidden" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field=' + field +' data-parent-field=' + parentField + ' data-has-text-piping=' + hasTextPiping + '/><label class="control-label">' + label + '</label><select class="form-control" name="' + name + '">' + option_html + '</select></div>';
                }

                html += '<div class="form-group select"><input type="hidden" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field=' + field +' data-show-child-value=' + showChildValue +'/><label class="control-label">' + label + '</label><select class="form-control" name="' + name + '">' + option_html + '</select></div>';
            }
            if (data_type === 'radio') {
                var option_html = '';
                let field = $(this).data('field');
                let parentField = null;
                let checkboxes = Array.from($(this).parent().find('.selection_'));
                let child = false;
                let hasChild = false;
                let showChildValue = null;
                let hasTextPipingInput = Array.from($(this).parent().find('.text_piping_selection'))[0];
                let hasTextPiping = false;
                const hasChildQuestion = checkboxes.find(box => box.checked);
                let showParentOptionsVal = false;
                let isCloseOption = false;
                let applyRandomisation = false;
                let applyRandomisationInput = Array.from($(this).parent().find('.randomisation_selection'));

                if (applyRandomisationInput.length > 0) applyRandomisation = applyRandomisationInput[0].checked;

                if (hasChildQuestion) {
                    hasChild = true;
                    showChildValue = hasChildQuestion.value;
                }

                $(this).find('.mt-radio').each(function () {
                    var foundInput = $(this).find('input[type=radio]');
                    var option = $(this).find('p').html();
                    var value = foundInput.val();
                    var dataField = foundInput.data("opt");
                    var optionInCloseOptions = currentCloseOptions.find(item => item === String(dataField));
                    
                    if (optionInCloseOptions) isCloseOption = true;

                    option_html += '<div class="form-check"><label class="form-check-label"><input type="radio" class="form-check-input" name="' + field + '" value="' + value + '" data-is-close-option="' + isCloseOption + '">' + value + '</label></div>';
                });

                if (checkboxes.length === 0) {
                    child = true; 
                    parentField = $(this).parent().find('.ref-to-prev-elem').attr('id');
                    let showParentOptions = $(document).find(`.mt-checkbox.mt-checkbox-outline.child_ input[type=checkbox]`);
                    if (Array.from(showParentOptions)[0]) showParentOptionsVal = Array.from(showParentOptions)[0].checked;

                    if (showParentOptionsVal) return html += '<div class="form-group radio"><input type="hidden" data-show-parent-options=' + true + ' data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field="' + field + '" data-parent-field="' + parentField + '"/><label class="control-label">' + label + '</label>' + option_html + '</div>';
                    if (hasTextPipingInput && hasTextPipingInput.checked) hasTextPiping = true
                    return html += '<div class="form-group radio"><input type="hidden"  data-show-parent-options=' + false + ' data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field="' + field + '" data-parent-field="' + parentField + '" data-has-text-piping="' + hasTextPiping + '" data-apply-randomisation="' + applyRandomisation + '"/><label class="control-label">' + label + '</label>' + option_html + '</div>';
                }

                html += '<div class="form-group radio"><input type="hidden" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field="' + field + '" data-show-child-value="' + showChildValue +'" data-apply-randomisation="' + applyRandomisation + '"/><label class="control-label">' + label + '</label>' + option_html + '</div>';
            }
            if (data_type === 'checkbox') {
                var option_html = '';
                let field = $(this).data('field');
                let parentField =  null;
                let checkboxes = Array.from($(this).parent().find('.selection_'));
                let child = false;
                let hasChild = false;
                let showChildValue = null;
                let hasTextPipingInput = Array.from($(this).parent().find('.text_piping_selection'))[0];
                let hasTextPiping = false;
                const hasChildQuestion = checkboxes.find(box => box.checked);
                let applyRandomisation = Array.from($(this).parent().find('.randomisation_selection'))[0].checked;

                if (hasChildQuestion) {
                    hasChild = true;
                    showChildValue = hasChildQuestion.value;
                }
                
                $(this).find('.mt-checkbox').each(function () {
                    var option = $(this).find('p').html();
                    var value = $(this).find('input[type=checkbox]').val();
                    option_html += '<div class="form-check"><label class="form-check-label"><input type="checkbox" class="form-check-input" name="' + name + '[]" value="' + value + '">' + value + '</label></div>';
                });

                if (checkboxes.length === 0) {
                    child = true;
                    parentField = $(this).parent().find('.ref-to-prev-elem').attr('id');
                    if (hasTextPipingInput && hasTextPipingInput.checked) hasTextPiping = true
                    return html += '<div class="form-group checkbox"><input type="hidden" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field="' + field + '" data-parent-field="' + parentField + '" data-has-text-piping="' + hasTextPiping + '" data-apply-randomisation="' + applyRandomisation + '"/><label class="control-label">' + label + '</label>' + option_html + '</div>';
                }

                html += '<div class="form-group checkbox"><input type="hidden" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field="' + field + '" data-show-child-value="' + showChildValue + '" data-apply-randomisation="' + applyRandomisation+ '"/><label class="control-label">' + label + '</label>' + option_html + '</div>';
            }
            if (data_type === 'range') {
                let field = $(this).data('field');
                let parentField = null;
                let placeholder = $(this).find('.form_input_placeholder').val();
                let checkboxes = Array.from($(this).find('.selection_'));
                let child = false;
                let hasChild = false;
                let showChildValue = null;
                let hasTextPipingInput = Array.from($(this).find('.text_piping_selection'))[0];
                let hasTextPiping = false;
                const hasChildQuestion = checkboxes.find(box => box.checked);

                if (hasChildQuestion) {
                    hasChild = true;
                    showChildValue = hasChildQuestion.value;
                }
                if (checkboxes.length === 0) {
                    child = true;
                    parentField = $(this).parent().find('.ref-to-prev-elem').attr('id');
                    if (hasTextPipingInput && hasTextPipingInput.checked) hasTextPiping = true

                    return html += '<div class="form-group range"><label class="control-label">' + label + '</label><input class="rating" type="range" max="5" oninput="this.style.setProperty(`--value`, `${this.valueAsNumber}`)" step="0.5" value="1" name="' + name + '" placeholder="' + placeholder + '" class="form-control" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field=' + field +' data-parent-field=' + parentField +' data-has-text-piping=' + hasTextPiping + '></div>';
                }
                
                html += '<div class="form-group range"><label class="control-label">' + label + '</label><input class="rating" type="range" max="5" oninput="this.style.setProperty(`--value`, `${this.valueAsNumber}`)" step="0.5" value="1" name="' + name + '" placeholder="' + placeholder + '" class="form-control" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field=' + field +' data-show-child-value=' + showChildValue +'></div>';
            }
            if (data_type === 'heading') {
                html += '<div class="form-group"><h1 class="text-dark">' + label + '</h1></div>';    
            }
            if (data_type === 'paragraph') {
                html += '<div class="form-group"><p class="text-dark">' + label + '</p></div>';    
            }
            if (data_type === 'file') {
                let field = $(this).data('field');
                let fileElemPrevAcceptTypes = $(document).find(`.preview .form-group input[type="file"][data-field=${field}]`).attr('accept');
                if (fileElemPrevAcceptTypes) return html += '<div class="form-group file"><p class="text-dark">' + label + '</p><input type="file" data-field="' + field + '" accept="' + fileElemPrevAcceptTypes + '" /></div>';
                html += '<div class="form-group file"><p class="text-dark">' + label + '</p><input type="file" data-field="' + field + '" /></div>';
            }
            if (data_type === "single_grid") {
                let field = $(this).data('field');
                let parentField = null;
                let checkboxes = Array.from($(this).parent().find('.selection_'));
                let child = false;
                let hasChild = false;
                let showChildValue = null;
                let hasTextPipingInput = Array.from($(this).parent().find('.text_piping_selection'))[0];
                let hasTextPiping = false;
                const hasChildQuestion = checkboxes.find(box => box.checked);

                let gridHtml = '';
                let gridColumnsHtml = '<th></th>';
                let gridRowsHtml = '';
                const gridColumns = Array.from($(this).find('.single-grid-col')).map(colInput => colInput.value);
                const gridRows = Array.from($(this).find('.single-grid-row')).map(inputRow => inputRow.value);
                gridColumns.forEach(column => gridColumnsHtml += '<th scope="col"><p>' + column + '</p></th>' );
                gridRows.forEach((row, index) => {
                    let allRowsHtml = '';
                    gridColumns.forEach(column => allRowsHtml += '<td class="align_Vert_Middle"><div class="table_Cell"><input type="radio" name="radio_' + field + index +'" /></div></td>' );
                    gridRowsHtml += '<tr><th scope="row" class="thead-primary"><p>' + row + '</p></th>' + allRowsHtml +'</tr>' 
                });
                gridHtml = '<div class="form-group table-responsive"><table class="table table-bordered table-hover"><thead class="thead-primary"><tr>' + gridColumnsHtml + '</tr></thead><tbody class="white_Bg">' + gridRowsHtml + '</tbody></table></div>'
                
                if (hasChildQuestion) {
                    hasChild = true;
                    showChildValue = hasChildQuestion.value;
                }

                if (checkboxes.length === 0) {
                    child = true;
                    parentField = $(this).parent().find('.ref-to-prev-elem').attr('id');
                    if (hasTextPipingInput && hasTextPipingInput.checked) hasTextPiping = true
                    return html += '<div class="form-group single_grid"><input type="hidden"  data-show-parent-options=' + false + ' data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field="' + field + '" data-parent-field="' + parentField + '" data-has-text-piping="' + hasTextPiping + '"/><label class="control-label">' + label + '</label> ' + gridHtml + '</div>'
                }
                
                html += '<div class="form-group single_grid"><input type="hidden" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field="' + field + '" data-show-child-value="' + showChildValue + '"/><label class="control-label">' + label + '</label> ' + gridHtml + '</div>'
            }
            if (data_type === "multi_grid") {
                let field = $(this).data('field');
                let parentField = null;
                let checkboxes = Array.from($(this).parent().find('.selection_'));
                let child = false;
                let hasChild = false;
                let showChildValue = null;
                let hasTextPipingInput = Array.from($(this).parent().find('.text_piping_selection'))[0];
                let hasTextPiping = false;
                const hasChildQuestion = checkboxes.find(box => box.checked);

                let gridHtml = '';
                let gridColumnsHtml = '<th></th>';
                let gridRowsHtml = '';
                const gridColumns = Array.from($(this).find('.multi-grid-col')).map(colInput => colInput.value);
                const gridRows = Array.from($(this).find('.multi-grid-row')).map(inputRow => inputRow.value);
                gridColumns.forEach(column => gridColumnsHtml += '<th scope="col"><p>' + column + '</p></th>' );
                gridRows.forEach(row => {
                    let allRowsHtml = '';
                    gridColumns.forEach(column => allRowsHtml += '<td class="align_Vert_Middle"><div class="table_Cell"><input type="checkbox" name="checkbox_' + field + '" /></div></td>' );
                    gridRowsHtml += '<tr><th scope="row" class="thead-primary"><p>' + row + '</p></th>' + allRowsHtml +'</tr>' 
                });
                gridHtml = '<div class="form-group table-responsive"><table class="table table-bordered table-hover"><thead class="thead-primary"><tr>' + gridColumnsHtml + '</tr></thead><tbody class="white_Bg">' + gridRowsHtml + '</tbody></table></div>'
                
                if (hasChildQuestion) {
                    hasChild = true;
                    showChildValue = hasChildQuestion.value;
                }
                if (checkboxes.length === 0) {
                    child = true;
                    parentField = $(this).parent().find('.ref-to-prev-elem').attr('id');
                    if (hasTextPipingInput && hasTextPipingInput.checked) hasTextPiping = true
                    return html += '<div class="form-group multi_grid"><input type="hidden"  data-show-parent-options=' + false + ' data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field="' + field + '" data-parent-field="' + parentField + '" data-has-text-piping="' + hasTextPiping + '"/><label class="control-label">' + label + '</label> ' + gridHtml + '</div>'
                }

                html += '<div class="form-group multi_grid"><input type="hidden" data-has-child=' + hasChild + ' data-is-child=' + child + ' data-field="' + field + '" data-show-child-value="' + showChildValue + '"/><label class="control-label">' + label + '</label> ' + gridHtml + '</div>'
            }
        });
        if (html.length) {
            $('.export_html').show();
        } else {
            $('.export_html').hide();
        }
        if (plain_html === 'html') {
            $('.preview').hide();
            $('.plain_html').show().find('textarea').val(html);
        } else {
            $('.plain_html').hide();
            $('.preview').html(html).show();
        }
    }

    $(document).on('click', '.export_html', function () {
        getPreview('html');
    });
});