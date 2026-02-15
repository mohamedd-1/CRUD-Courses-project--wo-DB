const express =require ('express')
const { body } = require ('express-validator');
const {validationSchema} =require ('../middlewares/validationSchema');

const router = express.Router()

const coursesController =  require ('../controller/courses.controller')


router.route('/')
      .get (coursesController.getAllCourses )
      .post (validationSchema() ,coursesController.addCourse);

router.route('/:courseId')
      .get (coursesController.getCourse)
      .patch(coursesController.updateCourse)
      .delete(coursesController.deleteCourse)


module.exports=router