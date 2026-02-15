let {courses} = require ('../Data/courses.js')
const {validationResult } = require ('express-validator');



const getAllCourses = (req,res)=>{
    res.json(courses);
}


const getCourse = (req,res)=>{
    const courseId = +req.params.courseId;
    const course =courses.find((course) => course.id === courseId);
    if (!course) {
      return res.status(404).json({msg : 'Course not found'});
    
}
    res.json(course);
    
  }

const addCourse = (req ,res ) => {
const errors = validationResult(req); 
if (!errors.isEmpty()) {
  return res.status(400).json({ errors: errors.array() });
}
const course = {id: courses.length +1 ,...req.body};
courses.push(course);
res.status(201).json({msg : 'Course created successfully',course});
}

const updateCourse = (req,res) => {
  const courseId = + req.params.courseId
  let course =courses.find ((course) => courseId === course.id)
if (!course)
{
  return res.status(404).json({msg : "course not found"})
}
course ={...course ,...req.body}
res.status(200).json (course)

}

const deleteCourse =(req,res) => {
  const courseId =req.params.courseId ;
  courses = courses.filter((course)=> courseId!==course.id)

  res.status(200).json({msg : "course deleted successfully",courses})
}

module.exports ={
  getAllCourses,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse
}
