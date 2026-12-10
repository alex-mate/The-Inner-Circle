const { body } = require("express-validator");

const signUpValidator = [
    body("first_name")
        .isString().withMessage("Please enter a single text value").bail()
        .trim()
        .notEmpty()
        .withMessage("First Name is required")
        .isLength({min: 2, max:100})
        .withMessage("First name must be between 2 and 100 characters"),
    
    body("last_name")
        .isString().withMessage("Please enter a single text value").bail()
        .trim()
        .notEmpty()
        .withMessage("Last Name is required")
        .isLength({min: 2, max: 100})
        .withMessage("Last name must be between 2 and 100 characters"),
    
    body("email")
        .isString().withMessage("Please enter a single text value").bail()
        .trim()
        .notEmpty()
        .withMessage("Email address is required")
        .isEmail()
        .withMessage("You need to use a valid email address")
        .normalizeEmail()
        .isLength({ max: 255 }).withMessage("Email must not exceed 255 characters"),
    
    body("password")
        .isString().withMessage("Password must be text").bail()
        .notEmpty().withMessage("Password is required")
        .isLength({min: 8})
        .withMessage("Password need to be at least 8 characters long")
        .isByteLength({ max: 72})
        .withMessage("Password must not exceed 72 bytes"),
    
    body("password_confirm")
        .isString().withMessage("Please confirm your password").bail()
        .custom((value, {req})=>{
            if (value !== req.body.password) {
                throw new Error("Passwords do not match");
            }
            return true;
        })
];

const validateMessage = [
    body("title")
        .isString().withMessage("Please enter a single text value").bail()
        .trim()
        .notEmpty()
        .withMessage("Title is required")
        .isLength({min:1, max:150})
        .withMessage("Title must be between 1 and 150 characters"),

    body("content")
        .isString().withMessage("Please enter a single text value").bail()
        .trim()
        .notEmpty()
        .withMessage("Content required")
        .isLength({max: 2000})
        .withMessage("Content cannot be longer than 2000 characters")
]

const loginValidator = [
    body("email").isString().withMessage("Email must be text").bail().trim().isEmail().withMessage("Enter a valid email address.").normalizeEmail(),
    body("password").isString().withMessage("Password must be text").bail().notEmpty().withMessage("Password is required.").isByteLength({ max: 72 }).withMessage("Password must not exceed 72 bytes.")
];

module.exports ={
    loginValidator,
    signUpValidator,
    validateMessage
}