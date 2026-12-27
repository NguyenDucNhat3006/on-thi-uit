import { designExam } from './exams/DesignExam'
import { boot } from './courses/boot'
import { Design } from './courses/Design'
import engine from './engines/ec312.js?url'
import Art from './art/EC312'
boot('EC312', engine, <Art cover />, Design, designExam)
