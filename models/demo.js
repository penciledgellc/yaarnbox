const mongoose = require('mongoose')

const defaultValues = {
    type: String,
    required: true,
    minlength: 3
}

module.exports = mongoose.model('demo', {
    first_name: defaultValues,
    last_name: defaultValues,
    email: defaultValues,
    phone: defaultValues,
    company: defaultValues,
    message: defaultValues
})