const express = require('express')
const AdminController = require('../../controller/admin/AdminController')
const {adminAuth} = require('../../middleware/AuthCheck')
const BlogImage = require('../../helper/blogImage')
const router = express.Router()

// Dashboard
router.get('/dashboard',adminAuth,AdminController.dashboard)

// Banner
router.get('/banner',adminAuth,AdminController.banner)
router.get('/banner/addpage',adminAuth,AdminController.addBanner)
router.post('/banner/create',adminAuth,BlogImage.single('image'),AdminController.createBanner)
router.get('/banner/edit/:id',adminAuth,AdminController.editBanner)
router.post('/banner/update/:id',adminAuth,BlogImage.single('image'),AdminController.updateBanner)
router.get('/banner/delete/:id',adminAuth,AdminController.deleteBanner)


// Blog Approval page
router.get('/blog/list',adminAuth,AdminController.blogList)

// Content list
router.get('/content/list',adminAuth,AdminController.contentList)
router.get('/content/addpage',adminAuth,AdminController.contentAdd)
router.post('/content/create',adminAuth,BlogImage.single('image'),AdminController.contentCreate)
router.get('/content/editpage/:id',adminAuth,AdminController.contentEditPage)
router.post('/content/edit/:id',adminAuth,AdminController.contentEdit)
router.get('/content/delete/:id',adminAuth,AdminController.deleteContent)

// Contact Us list
router.get('/contact/list',adminAuth,AdminController.contactList)

// Approve submitted blogs
router.get('/blog-approval/:id',adminAuth,AdminController.ApproveSubmittedBlogs)

// Reject submitted blogs
router.get('/blog-reject/:id',adminAuth,AdminController.RejectSubmittedBlogs)

// Comment list
router.get('/comments',adminAuth,AdminController.commentList)
router.get('/approve-comment/:id',adminAuth,AdminController.approveComment)
router.get('/reject-comment/:id',adminAuth,AdminController.rejectComment)

//about
// ------------------- INFO -------------------
router.get("/about/info", adminAuth,AdminController.listInfo)
router.get("/about/info/add", adminAuth,AdminController.addInfoForm)
router.post("/about/info/add", adminAuth,BlogImage.single("infoImage"), AdminController.createInfo)
router.get("/about/info/edit/:id", adminAuth,AdminController.editInfoForm)
router.post("/about/info/edit/:id", adminAuth,BlogImage.single("infoImage"), AdminController.updateInfo)
router.get("/about/info/delete/:id", adminAuth,AdminController.deleteInfo)

// ------------------- GRID -------------------
router.get("/about/grid", adminAuth,AdminController.listGrid)
router.get("/about/grid/add", adminAuth,AdminController.addGridForm)
router.post("/about/grid/add", adminAuth,AdminController.createGrid)
router.get("/about/grid/edit/:id", adminAuth,AdminController.editGridForm)
router.post("/about/grid/edit/:id", adminAuth,AdminController.updateGrid)
router.get("/about/grid/delete/:id", adminAuth,AdminController.deleteGrid)

// ------------------- TEAM -------------------
router.get("/about/team", adminAuth,AdminController.listTeam)
router.get("/about/team/add", adminAuth,AdminController.addTeamForm)
router.post("/about/team/add", adminAuth,BlogImage.single("teamImage"), AdminController.createTeam)
router.get("/about/team/edit/:id", adminAuth,AdminController.editTeamForm)
router.post("/about/team/edit/:id", adminAuth,BlogImage.single("teamImage"), AdminController.updateTeam)
router.get("/about/team/delete/:id", adminAuth,AdminController.deleteTeam)

// ------------------- ADVANTAGE -------------------
router.get("/about/advantage", adminAuth,AdminController.listAdvantage)
router.get("/about/advantage/add", adminAuth,AdminController.addAdvantageForm)
router.post("/about/advantage/add", adminAuth,BlogImage.single("advantageImage"), AdminController.createAdvantage)
router.get("/about/advantage/edit/:id", adminAuth,AdminController.editAdvantageForm)
router.post("/about/advantage/edit/:id", adminAuth,BlogImage.single("advantageImage"), AdminController.updateAdvantage)
router.get("/about/advantage/delete/:id", adminAuth,AdminController.deleteAdvantage)

//logout
router.get('/logout',AdminController.logout)


module.exports = router
