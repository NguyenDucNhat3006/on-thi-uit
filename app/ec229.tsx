import { lawExam } from './exams/LawExam'
import { boot } from './courses/boot'
import { Law } from './courses/Law'
import engine from './engines/ec229.js?url'
import Art from './art/EC229'
boot('EC229', engine, <Art />, Law, lawExam)
