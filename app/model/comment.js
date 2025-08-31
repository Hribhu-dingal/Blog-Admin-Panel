const mongoose = require('mongoose')
const Schema = mongoose.Schema


const commentSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    blogId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'blog',
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'], 
        default: 'Pending'
    },
}
)

const commentModel = mongoose.model('comment', commentSchema)

module.exports = commentModel