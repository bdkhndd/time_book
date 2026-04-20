import * as yup from 'yup';

//LOGIN schema
export const loginSchema = yup.object().shape({
  email: yup
    .string()
    .required()
    .email('Зөв имэйл хаяг оруулна уу!')
    .lowercase(),
  password: yup.string().required(),
});

//EDIT data
export const editDataSchema = yup.object().shape({
  doneProc: yup.string().required(),
  desc: yup.string().required(),
});
// Register schema
export const registerSchema = yup.object().shape({
  email: yup.string().required().lowercase(),
});

// privacy information
export const privacyInfo = yup.object().shape({
  email: yup.string().email().required('Имэйл заавал шаардлагатай'),
  phone: yup
    .string()
    .required('Утасны дугаар шаардлагатай')
    .matches(/^(?:\+976)?(8\d{7}|9\d{7})$/, 'Буруу утасны дугаар байна'),
  first_name: yup.string().required('Өөрийн нэр заавал оруулна'),
  last_name: yup.string().required('Эцэг/Эхийн нэр заавал оруулна'),
  password: yup
    .string()
    .required('Нууц үг заавал оруулна')
    .min(8, 'Нууц үг хамгийн багадаа 8 тэмдэгт байх ёстой')
    .matches(/[a-z]/, 'Нууц үг жижиг үсэг агуулсан байх ёстой')
    .matches(/[A-Z]/, 'Нууц үг том үсэг агуулсан байх ёстой'),
  repeatPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Нууц үг таарахгүй байна')
    .required('Нууц үгээ давтан оруулна уу'),
  selectedValues: yup.object().shape({
    aimag_id: yup.number().required('Аймаг, нийслэл заавал сонгоно уу'),
    sum_id: yup.number().required('Аймаг, нийслэл заавал сонгоно уу'),
    horoo_id: yup.number().required('Аймаг, нийслэл заавал сонгоно уу'),
  }),
});

export const postData = yup.object().shape({
  Description: yup.string().required(),
  ImagePath: yup.string().required(),
  Privacy: yup.string().required('12314'),
});

export const sendEmailPin = yup.object().shape({
  email: yup
    .string()
    .required('Имэйл эсвэл утасны дугаар шаардлагатай')
    .test(
      'email-or-phone',
      'Зөв имэйл эсвэл утасны дугаар оруулна уу!',
      function (value) {
        const emailRegex = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
        const phoneRegex = /^(?:\+976|976)?[89][0-9]{7}$/;
        return emailRegex.test(value) || phoneRegex.test(value);
      },
    ),
});

export const sendPin = yup.object().shape({
  email: yup.string().required(),
  pin: yup.string().required(),
});

export const repeatPassSchema = yup.object().shape({
  password: yup
    .string()
    .required('Нууц үг заавал оруулна')
    .min(8, 'Нууц үг хамгийн багадаа 8 тэмдэгт байх ёстой')
    .matches(/[a-z]/, 'Нууц үг жижиг үсэг агуулсан байх ёстой')
    .matches(/[A-Z]/, 'Нууц үг том үсэг агуулсан байх ёстой'),
  repeatPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Нууц үг таарахгүй байна')
    .required('Нууц үгээ давтан оруулна уу'),
});
