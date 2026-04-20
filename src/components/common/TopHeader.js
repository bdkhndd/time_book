import React, {useContext} from 'react';
import {MainAppbar, MainAppbarNotLogged} from './CHeader';
import {AuthContext} from '../../context/AuthContext/authContext';
import {useGetAuthInfo} from '../../api/user';

const TopHeader = ({plus_icon = true, search_icon = true}) => {
  const {state} = useContext(AuthContext);
  const {auth, authError, authLoading} = useGetAuthInfo();

  return (
    <>
      {state?.userToken ? (
        <MainAppbar
          user_data={auth}
          search_icon={search_icon}
          plus_icon={plus_icon}
        />
      ) : (
        <MainAppbarNotLogged />
      )}
    </>
  );
};

export default TopHeader;
