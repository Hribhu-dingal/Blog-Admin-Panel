const express = require('express')
const {userAuth} = require('../../middleware/AuthCheck')
const BlogImage = require('../../helper/blogImage')
const FrontendController = require('../../controller/frontend/FrontendController')
const router = express.Router()

//homepage
router.get('/',FrontendController.homepage)

// dashboard
router.get('/dashboard',userAuth,FrontendController.dashboard)

//aboutpage
router.get('/about',FrontendController.aboutPage)

// blog page
router.get('/blog',userAuth,FrontendController.createblogPage)

// create blog
router.post('/blog/create',userAuth,BlogImage.single('image'),FrontendController.blogCreate) 

//contact page
router.get('/contact',FrontendController.contactPage)
router.post('/contact-us',FrontendController.contactUs)

// See more page
router.get('/see-more/:id',FrontendController.morePage)
router.post('/see-more/:id/comment',userAuth,BlogImage.single('image'),FrontendController.commentCreate)

//registration page
router.get('/register',FrontendController.registerPage)
router.post('/register/user',FrontendController.registerUser)

// Verify otp
router.get('/verify-otp-page',FrontendController.verifyotpPage)
router.post('/verify-otp',FrontendController.verifyotp)

//login page
router.get('/login',FrontendController.loginPage)
router.post('/login/user',FrontendController.loginUser)

//Forgot password
router.get('/forgot-password-page',FrontendController.forgotPasswordPage) 
router.post('/reset-password-link',FrontendController.resetPasswordLink) 
router.get('/reset-password-page/:id/:token',FrontendController.resetPasswordPage) 
router.post('/reset-password/:id/:token',FrontendController.resetPassword) 

// logout
router.get('/logout',FrontendController.logout)


module.exports = router