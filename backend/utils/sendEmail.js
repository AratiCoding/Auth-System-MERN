const nodemailer = require("nodemailer");


exports.sendEmail = async (to,subject,test)=>{
    const transporter = nodemailer.createTransport({
        service :"gmail",
        auth :{
            user:process.env.EMAIL_USER,
            pass : process.env.EMAIL_PASS
        }
    });

    await transporter.sendEmail({
        from : process.env.EMAIL_USER,
        to,
        subject,
        text
    });
};

