/* eslint-disable prettier/prettier */
// material-ui
import { Button, FormControl, Grid, Input, InputLabel, Select, MenuItem } from '@mui/material';
import useProfile from 'hooks/useProfile';
import { useEffect, useState } from 'react';

import { useNavigate } from 'react-router';
import { getUserById, updateUserById } from 'services/user';

// project imports
import MainCard from 'ui-component/cards/MainCard';

// ==============================|| SAMPLE PAGE ||============================== //

const ProfileSeller = () => {
  const [profile] = useProfile();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    bank_account: '',
    bank_name: '',
    legal_number: '',
    role: ''
  });

  useEffect(() => {
    getUserById((result) => {
      setForm({ ...result.data });
    }, profile.id);
  }, []);

  const submitHandler = () => {
    updateUserById(form, profile.id).then(() => navigate('/app'));
  };

  return (
    <MainCard title="Profile">
      <Grid container spacing={2}>
        <Grid item xs={7} justifyItems="center" alignItems="center">
          <Grid container spacing={2}>
            <Grid item xs={7}>
              <FormControl fullWidth>
                <InputLabel>Nama</InputLabel>
                <Input
                  aria-describedby="my-helper-text"
                  value={form.name}
                  required
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </FormControl>
            </Grid>
            <Grid item xs={7}>
              <FormControl fullWidth>
                <InputLabel>Email address</InputLabel>
                <Input
                  disabled
                  type="email"
                  aria-describedby="my-helper-text"
                  value={form.email}
                  required
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </FormControl>
            </Grid>
            <Grid item xs={7}>
              <FormControl fullWidth>
                <InputLabel>Nomor Telepon</InputLabel>
                <Input
                  type="phoneNumber"
                  aria-describedby="my-helper-text"
                  value={form.phoneNumber}
                  required
                  onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                />
              </FormControl>
            </Grid>
            <Grid item xs={7}>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Pilih Bank</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={form.bank_name}
                  label="Pilih Bank"
                  onChange={(e) => setForm({ ...form, bank_name: e.target.value })}
                >
                  <MenuItem value="BCA">BCA</MenuItem>
                  <MenuItem value="BRI">BRI</MenuItem>
                  <MenuItem value="MANDIRI">MANDIRI</MenuItem>
                  <MenuItem value="BSI">BSI</MenuItem>
                  <MenuItem value="BNI">BNI</MenuItem>
                  <MenuItem value="BTN">BTN</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={7}>
              <FormControl fullWidth>
                <InputLabel>Nomor Rekening</InputLabel>
                <Input
                  type="bank_account"
                  aria-describedby="my-helper-text"
                  value={form.bank_account}
                  required
                  onChange={(e) => setForm({ ...form, bank_account: e.target.value })}
                />
              </FormControl>
            </Grid>
            <Grid item xs={7}>
              <FormControl fullWidth>
                <InputLabel>No. SIUP</InputLabel>
                <Input
                  type="legal_number"
                  aria-describedby="my-helper-text"
                  value={form.legal_number}
                  required
                  onChange={(e) => setForm({ ...form, legal_number: e.target.value })}
                />
              </FormControl>
            </Grid>
            <Grid item xs={7}>
              <FormControl fullWidth>
                <InputLabel>Role</InputLabel>
                <Input aria-describedby="my-helper-text" value={form.role} disabled />
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <Button variant="contained" sx={{ mr: 1 }} color="success" onClick={() => submitHandler()}>
                Edit User
              </Button>
              <Button variant="contained" onClick={() => navigate('/app/users')}>
                Kembali
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </MainCard>
  );
};

export default ProfileSeller;
