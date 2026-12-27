import { erpExam } from './exams/ErpExam'
import { boot } from './courses/boot'
import { Erp } from './courses/Erp'
import engine from './engines/is336.js?url'
import Art from './art/IS336'
boot('IS336', engine, <Art />, Erp, erpExam)
