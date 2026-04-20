import {useContext, useState} from 'react';
import {AuthContext} from '../context/AuthContext/authContext';
import {saveToken, saveUserId} from '../utils/asyncstorage';
import {useNavigation} from '@react-navigation/native';
import {loginSchema} from '../common/formScheme';
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import {StackNav} from '../navigation/NavigationKeys';

const useLogin = () => {
  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm({resolver: yupResolver(loginSchema)});
  const [loading, setloading] = useState(false);
  const [errorBack, setErrorBack] = useState('');

  const {
    handlers: {LOGIN, signIn},
  } = useContext(AuthContext);
  const navigation = useNavigation();

  const onHandler = values => {
    try {
      setloading(true);

      LOGIN(`/login`, values)
        .then(res => {
          if (res?.status === 200) {
            setloading(false);
            signIn(res?.data);
            saveUserId(res?.data?.user_id);
            saveToken(res?.data?.token);
            navigation.reset({
              index: 0,
              routes: [
                {
                  name: StackNav.TabBar,
                },
              ],
            });
          }
        })
        .catch(e => {
          setErrorBack(e?.response?.data?.response_msg);
        })
        .finally(e => {
          setloading(false);
        });
    } catch (e) {
      setloading(false);
      // validateCardNumber();
    }
  };

  return {onHandler, loading, control, handleSubmit, errors, errorBack};
};
export default useLogin;
