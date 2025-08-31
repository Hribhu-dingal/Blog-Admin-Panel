const Blog = require('../../model/blog')
const ContactUs = require('../../model/contactUs')
const Content = require('../../model/content')
const Comment = require('../../model/comment')
const Banner = require('../../model/banner')
const AboutInfo = require('../../model/about/aboutInfo')
const AboutGrid = require('../../model/about/aboutGrid')
const AboutTeam = require('../../model/about/aboutTeam')
const AboutAdvantage = require('../../model/about/aboutAdvantage')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const path = require('path')
const fs = require('fs')


class AdminController {

    async dashboard(req, res) {
        res.render('admin/Dashboard', {
            title: 'Admin Dasboard'

        })
    }

    async banner(req, res) {
        try {
            const banners = await Banner.find();
            return res.render('admin/banner', {
                title: 'Banner List',
                message: req.flash('message'),
                data: banners
            })
        } catch (error) {
            console.log(error)
        }
    }

    async addBanner(req, res) {
        try {
            res.render('admin/bannerAdd', {
                title: 'Banner Add page',
                message: req.flash('message')
            })
        } catch (error) {
            console.log(error)
        }
    }

    async createBanner(req, res) {
        try {
            const { title, subtitle } = req.body;

            const banner = new Banner({
                title, subtitle
            })

            if (req.file) {
                banner.image = req.file.path
            }

            const savedBanner = await banner.save();

            if (savedBanner) {
                req.flash('success', 'Banner created successfully');
                return res.redirect('/admin/banner')
            } else {
                req.flash('error', 'Failed to create banner');
                return res.redirect('/admin/banner/addpage');
            }
        } catch (err) {
            console.error('Error in createBanner:', err);
            next(err);
        }
    }

    async editBanner(req, res) {
        try {
            const id = req.params.id
            const banner = await Banner.findById(id)

            if (banner) {
                res.render('admin/bannerEdit', {
                    title: 'Banner Edit Page',
                    message: req.flash('message'),
                    banner
                })
            } else {
                res.redirect('/admin/banner')
            }
        } catch (error) {
            console.log(error);
        }
    }


    async updateBanner(req, res) {
        try {
            const id = req.params.id;
            const banner = await bannerModel.findById(id);

            if (banner.image) {
                const bannerImageName = path.basename(banner.image)
                const bannerImagePath = path.join(__dirname, "../../uploads", bannerImageName)

                fs.unlink(bannerImagePath, (error) => {
                    if (error) {
                        console.log("Failed to delete image")
                    }
                    else {
                        console.log("Image Deleted sucessfully")
                    }
                })

                if (req.file) {
                    banner.image = req.file.path
                    await banner.save()
                }

                if (await Banner.findByIdAndUpdate(id, req.body, { new: true })) {
                    req.flash('message', "Banner updated successfully")
                    res.redirect('/admin/banner')
                }

            }

        } catch (error) {
            console.log(error);
        }
    }

    async deleteBanner(req, res) {
        try {
            const id = req.params.id
            const banner = await Banner.findById(id)

            if (banner.image) {
                const bannerImageName = path.basename(banner.image)
                const bannerImagePath = path.join(__dirname, "../../uploads", bannerImageName)

                fs.unlink(bannerImagePath, (error) => {
                    if (error) {
                        console.log("Failed to delete image")
                    }
                    else {
                        console.log("Image Deleted sucessfully")
                    }
                })

                if (req.file) {
                    banner.image = req.file.path
                    await banner.save()
                }

                if (await Banner.findByIdAndDelete(id)) {
                    req.flash('message', "Data deleted successfully")
                    res.redirect('/admin/banner')
                }
            }
        }
        catch (error) {
            console.log(error)
        }
    }

    // Content Section 
    async contentList(req, res) {
        const allcontent = await Content.find()
        res.render('admin/content', {
            title: 'Content List',
            message: req.flash('message'),
            contents: allcontent
        })
    }

    async contentAdd(req, res) {
        res.render('admin/contentAdd', {
            title: 'Content Add page',
            message: req.flash('message')
        })
    }

    async contentCreate(req, res) {
        try {
            const { content } = req.body

            if (!content) {
                req.flash('message', 'All input fields required')
                return res.redirect('/admin/content/addpage')
            }

            const contentData = new Content({
                content
            })

            if (req.file) {
                contentData.image = req.file.path
            }

            const savedContent = await contentData.save()
            console.log(savedContent)
            if (savedContent) {
                req.flash('message', 'Saved content succesfully')
                res.redirect('/admin/content/list')
            }
            else {
                req.flash('message', 'Failed to save content')
                return res.redirect('/admin/content/addpage')
            }
        }
        catch (error) {
            console.log(error)
        }
    }

    async contentEditPage(req, res) {
        const id = req.params.id
        const content = await Content.findById(id)
        console.log(content)
        res.render('admin/contentEdit', {
            title: 'Content Edit page',
            message: req.flash('message'),
            content
        })
    }

    async contentEdit(req, res) {
        try {
            const id = req.params.id
            const content = await Content.findById(id)

            if (content.image) {
                const ContentImageName = path.basename(content.image)
                const ContentImagePath = path.join(__dirname, "../../uploads", ContentImageName)

                fs.unlink(ContentImagePath, (error) => {
                    if (error) {
                        console.log("Failed to delete image")
                    }
                    else {
                        console.log("Image Deleted sucessfully")
                    }
                })

                if (req.file) {
                    content.image = req.file.path
                    await content.save()
                }

                if (await Content.findByIdAndUpdate(id, req.body, { new: true })) {
                    req.flash('message', "Data updated successfully")
                    res.redirect('/admin/content/list')
                }

            }
        }
        catch (error) {
            console.log(error)
        }
    }

    async deleteContent(req, res) {
        try {
            const id = req.params.id
            const content = await Content.findById(id)

            if (content.image) {
                const contentImageName = path.basename(content.image)
                const contentImagePath = path.join(__dirname, '../../uploads', contentImageName)

                fs.unlink(contentImagePath, (error) => {
                    if (error) {
                        console.log('Failed to delete image')
                    }
                    else {
                        console.log('Image deleted successfully')
                    }
                })

                if (await Content.findByIdAndDelete(id)) {
                    req.flash('message', "Data deleted successfully")
                    res.redirect('/admin/content/list')
                }
            }
        }
        catch (error) {
            console.log(error)
        }
    }

    // Blog list
    async blogList(req, res) {
        const allBlogs = await Blog.find()
        res.render('admin/Blog', {
            title: 'Blog List',
            message: req.flash('message'),
            blogs: allBlogs
        })
    }


    async ApproveSubmittedBlogs(req, res) {
        try {
            const id = req.params.id
            const Approvedblog = await Blog.findByIdAndUpdate(id, { status: 'Approved' })

            if (Approvedblog) {
                req.flash('message', 'Blog approved')
                return res.redirect('/admin/blog/list')
            }
            else {
                req.flash('message', 'Unable to approve blog')
                return res.redirect('/admin/blog/list')
            }

        } catch (error) {
            console.log(error)
        }
    }

    async RejectSubmittedBlogs(req, res) {
        try {
            const id = req.params.id
            const rejectBlog = await Blog.findByIdAndUpdate(id, { status: 'Rejected' })

            if (rejectBlog) {
                req.flash('message', 'Blog rejected')
                return res.redirect('/admin/blog/list')
            }
            else {
                req.flash('message', 'Unable to reject blog')
                return res.redirect('/admin/blog/list')
            }
        }
        catch (error) {
            console.log(error)
        }

    }

    // Comment list
    async commentList(req, res) {
        const allcomments = await Comment.find()
        res.render('admin/commentList', {
            title: 'Comments Page',
            comments: allcomments,
            message: req.flash('message')
        })
    }

    // Approve Comment
    async approveComment(req, res) {
        try {
            await Comment.findByIdAndUpdate(req.params.id, { status: 'Approved' });
            req.flash('message', 'Comment Approved');
            res.redirect('/admin/comments');
        } catch (error) {
            console.error(error);
        }
    }

    // Reject Comment
    async rejectComment(req, res) {
        try {
            await Comment.findByIdAndUpdate(req.params.id, { status: 'Rejected' });
            req.flash('message', 'Comment Rejected');
            res.redirect('/admin/comments');
        } catch (err) {
            console.error(err);
            res.redirect('/admin/comments');
        }
    }

    // Contact list
    async contactList(req, res) {
        const allContacts = await ContactUs.find()
        res.render('admin/contactUs', {
            title: 'Contact Us List',
            message: req.flash('message'),
            contacts: allContacts
        })
    }

    //adout Section\\

    // ------------------- INFO -------------------
    async listInfo(req, res) {
        const infos = await AboutInfo.find();
        res.render("admin/about/info/list", {
            title: "All About Info",
            infos
        });
    }
    async addInfoForm(req, res) {
        res.render("admin/about/info/add", {
            title: "Add About Info"
        });
    }
    async createInfo(req, res) {
        const data = req.body;
        if (req.file) {
            data.infoImage = req.file.path;
        }
        await AboutInfo.create(data);
        res.redirect("/admin/about/info");
    }
    async editInfoForm(req, res) {
        const info = await AboutInfo.findById(req.params.id);
        res.render("admin/about/info/edit", {
            title: "Edit About Info",
            info
        });
    }
    async updateInfo(req, res) {
        try {
            const info = await AboutInfo.findById(req.params.id);
            if (!info) {
                req.flash("error", "Info not found");
                return res.redirect("/admin/about/info");
            }

            // Handle new file upload
            if (req.file) {
                // Delete old image if exists
                if (info.infoImage) {
                    const oldPath = path.join(__dirname, "../../uploads", path.basename(info.infoImage));
                    if (fs.existsSync(oldPath)) {
                        fs.unlinkSync(oldPath);
                    }
                }
                // Save new image path
                req.body.infoImage = req.file.path;
            }

            await AboutInfo.findByIdAndUpdate(req.params.id, req.body, { new: true });
            req.flash("success", "Info updated successfully!");
            res.redirect("/admin/about/info");
        } catch (err) {
            console.error(err);
            req.flash("error", "Something went wrong while updating!");
            res.redirect("/admin/about/info");
        }
    }

    async deleteInfo(req, res) {
        try {
            const info = await AboutInfo.findById(req.params.id);
            if (!info) {
                req.flash("error", "Info not found");
                return res.redirect("/admin/about/info");
            }

            // Delete image if exists
            if (info.infoImage) {
                const oldPath = path.join(__dirname, "../../uploads", path.basename(info.infoImage));
                if (fs.existsSync(oldPath)) {
                    fs.unlinkSync(oldPath);
                }
            }

            await AboutInfo.findByIdAndDelete(req.params.id);
            req.flash("success", "Info deleted successfully!");
            res.redirect("/admin/about/info");
        } catch (err) {
            console.error(err);
            req.flash("error", "Something went wrong while deleting!");
            res.redirect("/admin/about/info");
        }
    }


    // ------------------- GRID -------------------
    async listGrid(req, res) {
        const grids = await AboutGrid.find();
        res.render("admin/about/grid/list", {
            title: "All About Grid",
            grids
        });
    }
    async addGridForm(req, res) {
        res.render("admin/about/grid/add", {
            title: "Add About Grid"
        });
    }
    async createGrid(req, res) {
        await AboutGrid.create(req.body);
        res.redirect("/admin/about/grid");
    }
    async editGridForm(req, res) {
        const grid = await AboutGrid.findById(req.params.id);
        res.render("admin/about/grid/edit", {
            title: "Edit About Info",
            grid
        });
    }
    async updateGrid(req, res) {
        await AboutGrid.findByIdAndUpdate(req.params.id, req.body);
        res.redirect("/admin/about/grid");
    }
    async deleteGrid(req, res) {
        await AboutGrid.findByIdAndDelete(req.params.id);
        res.redirect("/admin/about/grid");
    }
    // ------------------- TEAM -------------------
    async listTeam(req, res) {
        const teams = await AboutTeam.find();
        res.render("admin/about/team/list", {
            title: "All About Team",
            teams
        });
    }
    async addTeamForm(req, res) {
        res.render("admin/about/team/add", {
            title: "Add About Team",
        });
    }
    async createTeam(req, res) {
        const data = req.body;
        if (req.file) {
            data.teamImage = req.file.path;
        }
        
        await AboutTeam.create(data);
        res.redirect("/admin/about/team");
    }
    async editTeamForm(req, res) {
        const team = await AboutTeam.findById(req.params.id);
        res.render("admin/about/team/edit", {
            title: "Edit About Team",
            team
        });
    }
    async updateTeam(req, res) {
        try {
            const team = await AboutTeam.findById(req.params.id);
            if (!team) {
                req.flash("error", "Team not found");
                return res.redirect("/admin/about/team");
            }

            // Handle new file upload
            if (req.file) {
                // Delete old image if exists
                if (team.teamImage) {
                    const oldPath = path.join(__dirname, "../../uploads", path.basename(team.teamImage));
                    if (fs.existsSync(oldPath)) {
                        fs.unlinkSync(oldPath);
                    }
                }
                // Save new image path
                req.body.teamImage = req.file.path;
            }

            await AboutTeam.findByIdAndUpdate(req.params.id, req.body, { new: true });
            req.flash("success", "Team updated successfully!");
            res.redirect("/admin/about/team");
        } catch (err) {
            console.error(err);
            req.flash("error", "Something went wrong while updating Team!");
            res.redirect("/admin/about/team");
        }
    }

    async deleteTeam(req, res) {
        try {
            const team = await AboutTeam.findById(req.params.id);
            if (!team) {
                req.flash("error", "Team not found");
                return res.redirect("/admin/about/team");
            }

            // Delete image if exists
            if (team.teamImage) {
                const oldPath = path.join(__dirname, "../../uploads", path.basename(team.teamImage));
                if (fs.existsSync(oldPath)) {
                    fs.unlinkSync(oldPath);
                }
            }

            await AboutTeam.findByIdAndDelete(req.params.id);
            req.flash("success", "Team deleted successfully!");
            res.redirect("/admin/about/team");
        } catch (err) {
            console.error(err);
            req.flash("error", "Something went wrong while deleting Team!");
            res.redirect("/admin/about/team");
        }
    }

    // -------- ADVANTAGE --------
    async listAdvantage(req, res) {
        const advantages = await AboutAdvantage.find();
        res.render("admin/about/advantage/list", {
            title: "All About Advantage",
            advantages
        });
    }
    async addAdvantageForm(req, res) {
        res.render("admin/about/advantage/add", {
            title: "Add About Advantage",
        });
    }
    async createAdvantage(req, res) {
        const data = req.body;
        if (req.file) {
            data.advantageImage = req.file.path;
        }
        await AboutAdvantage.create(data);
        res.redirect("/admin/about/advantage");
    }
    async editAdvantageForm(req, res) {
        const adv = await AboutAdvantage.findById(req.params.id);
        res.render("admin/about/advantage/edit", {
            title: "Edit About Advantage",
            adv
        });
    }
    async updateAdvantage(req, res) {
        try {
            const advantage = await AboutAdvantage.findById(req.params.id);
            if (!advantage) {
                req.flash("error", "Advantage not found");
                return res.redirect("/admin/about/advantage");
            }

            // Handle new file upload
            if (req.file) {
                // Delete old image if exists
                if (advantage.advantageImage) {
                    const oldPath = path.join(__dirname, "../../uploads", path.basename(advantage.advantageImage));
                    if (fs.existsSync(oldPath)) {
                        fs.unlinkSync(oldPath);
                    }
                }
                // Save new image path
                req.body.advantageImage = req.file.path;
            }

            await AboutAdvantage.findByIdAndUpdate(req.params.id, req.body, { new: true });
            req.flash("success", "Advantage updated successfully!");
            res.redirect("/admin/about/advantage");
        } catch (err) {
            console.error(err);
            req.flash("error", "Something went wrong while updating Advantage!");
            res.redirect("/admin/about/advantage");
        }
    }

    async deleteAdvantage(req, res) {
        try {
            const advantage = await AboutAdvantage.findById(req.params.id);
            if (!advantage) {
                req.flash("error", "Advantage not found");
                return res.redirect("/admin/about/advantage");
            }

            // Delete image if exists
            if (advantage.advantageImage) {
                const oldPath = path.join(__dirname, "../../uploads", path.basename(advantage.advantageImage));
                if (fs.existsSync(oldPath)) {
                    fs.unlinkSync(oldPath);
                }
            }

            await AboutAdvantage.findByIdAndDelete(req.params.id);
            req.flash("success", "Advantage deleted successfully!");
            res.redirect("/admin/about/advantage");
        } catch (err) {
            console.error(err);
            req.flash("error", "Something went wrong while deleting Advantage!");
            res.redirect("/admin/about/advantage");
        }
    }

    async logout(req, res) {
        res.clearCookie('adminToken')
        res.redirect('/login')
    }


}

module.exports = new AdminController()