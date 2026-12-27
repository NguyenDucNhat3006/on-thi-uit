import { crmExam } from './exams/CrmExam'
import { boot } from './courses/boot'
import { Crm } from './courses/Crm'
import engine from './engines/ec213.js?url'
import Art from './art/CrmCover'
boot('EC213', engine, <Art />, Crm, crmExam)
