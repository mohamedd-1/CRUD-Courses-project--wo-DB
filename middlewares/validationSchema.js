const { body } = require ('express-validator');

const validationSchema =() => {
  return[
         body ('name')
          .notEmpty()
          .withMessage('Name is required')
          .isLength({min :3})
          .withMessage('Name at least is 3 digit'),
         body ('price').
           notEmpty()
          .withMessage('Price is required')
      ]
    }


    
    module.exports = {
      validationSchema
    }