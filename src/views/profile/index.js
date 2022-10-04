/* eslint-disable prettier/prettier */
/* eslint-disable react-hooks/exhaustive-deps */
// material-ui
import { Button, Typography, Avatar, Grid, FormControl, TextField, Select, MenuItem, } from '@mui/material';
import axios from 'axios';
import { URL_API } from 'core/constant';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { getUserAll } from 'services/user';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import moment from 'moment';
import { CenterFocusStrong } from '@mui/icons-material';

// ==============================|| SAMPLE PAGE ||============================== //

const UserProfilePage = () => {
  const [users, setUsers] = useState([]);

  const get = () => {
    // AXIOS
    // console.log('@GETTT');
  };

  const deleteData = (id) => {
    // HIT API
    const res = {
      status: 200
    };

    if (res.status === 200) {
      get();
    }
  };

  useEffect(() => {
    // const getBrandAll = async (cb) => {
    axios({
      method: 'GET',
      url: `${URL_API}/users?populate=Upload`
    }).then((result) => {
      // setTest(1);
    });

    // };
  }, []);

  // useEffect(() => {
  //     console.log(test, '@TESSTTT2');

  //     // return () => {
  //     //     second;
  //     // };
  // }, [test?.number2]);

  // useEffect(() => {
  //     const intervals = setInterval(() => {
  //         console.log(test?.number1);
  //     }, 1000);

  //     return () => {
  //         setTest({ ...test, number1: 0 });
  //     };
  // }, []);

  return (
    <MainCard title="Pengaturan Akun" justifyItems="center" alignItems="center">
      {/* {a} */}
      <Avatar style={{
        width: 200,
        height: 200,
      }} />
      <br />
      <Grid item xs={12}>
        <Button variant="contained" sx={{ mr: 1 }} color="success">
          Ubah Gambar
        </Button>
      </Grid>
      <br />
      <Grid container spacing={2}>
        <Grid item xs={7} justifyItems="center" alignItems="center">
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <span>Username</span>
              <FormControl fullWidth>
                <TextField
                  fullWidth
                  required
                  id="outlined-required"
                  size="small"
                  // value={order.Item.Brand.name}
                  style={{ 'margin-top': '8px' }}
                  disabled
                />
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <span>Password</span>
              <FormControl fullWidth>
                <TextField
                  fullWidth
                  required
                  id="outlined-required"
                  size="small"
                  // value={order.Item.price}
                  style={{ 'margin-top': '8px' }}
                  disabled
                />
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <Button variant="contained" sx={{ mr: 1 }} color="success">
                Edit Profile
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </MainCard>
  );
};

export default UserProfilePage;
