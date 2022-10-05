/* eslint-disable no-prototype-builtins */
import {
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    Grid,
    IconButton,
    MenuItem,
    Select,
    Stack,
    TextField,
    Typography
} from '@mui/material';
import { IconCopy } from '@tabler/icons';
import { URL_DOMAIN } from 'core/constant';
import useScriptRef from 'hooks/useScriptRef';

import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import toRupiah from 'utils/toRupiah';

const ModalWithdrawDetail = ({ modal, handleClose, handleSubmit }) => {
    const [status, setStatus] = useState(modal?.data?.status);
    const [reason, setReason] = useState(modal?.data?.reason || null);
    const [media, setMedia] = useState(null);

    const getFile = async (_data) => {
        const response = await fetch(`${URL_DOMAIN}${_data?.path}`);
        // eslint-disable-next-line no-await-in-loop
        const data = await response.blob();
        const file = new File([data], _data?.filename, {
            type: data.type
        });

        setMedia(file);
    };

    const handleMedia = (e) => {
        e.preventDefault();
        const targetFiles = e.target.files;
        const targetFilesObject = [...targetFiles];

        const isValidImage =
            targetFilesObject[0].type === 'image/jpeg' ||
            targetFilesObject[0].type === 'image/jpg' ||
            targetFilesObject[0].type === 'image/png';

        if (isValidImage) {
            const isLt5MB = targetFilesObject[0].size <= 15242880;
            if (!isLt5MB) {
                // eslint-disable-next-line no-alert
                alert(`Invalid Size, Image cannot be more than 5 MB`);
            } else {
                setMedia(targetFilesObject[0]);
            }
        }
    };

    useEffect(() => {
        if (modal?.data !== null && modal?.data?.Upload !== null) {
            getFile(modal?.data?.Upload);
        }

        setStatus(modal?.data?.status);
        setReason(modal?.data?.reason);

        return () => {};
    }, [modal]);

    return (
        <Dialog
            onClose={() => {
                setStatus(modal?.data?.status);
                handleClose();
            }}
            open={modal.isOpen}
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle>{modal.title || 'Detail'}</DialogTitle>
            <DialogContent>
                <Stack direction="column" spacing={3} mt={2}>
                    <div>
                        <Typography variant="subtitle2" mb={1}>
                            STATUS
                        </Typography>
                        {modal?.data?.status === 'Berhasil' ? (
                            <Chip
                                label="Berhasil"
                                sx={{ bgcolor: 'success.dark', color: 'background.paper', borderRadius: 2 }}
                                size="small"
                            />
                        ) : (
                            <Chip label="Pengajuan Diproses" sx={{ bgcolor: 'warning.main', borderRadius: 2 }} size="small" />
                        )}
                    </div>
                    <div>
                        <Typography variant="subtitle2">NOMOR TRANSAKSI</Typography>
                        <Typography variant="subtitle1">{modal?.data?.trxId}</Typography>
                    </div>
                    <div>
                        <Typography variant="subtitle2">BANK TUJUAN</Typography>
                        <Typography variant="subtitle1">{modal?.data?.bankName}</Typography>
                    </div>
                    <div>
                        <Typography variant="subtitle2">NOMOR REKENING TUJUAN</Typography>
                        <Typography variant="subtitle1">{modal?.data?.bankAccount}</Typography>
                    </div>
                    <div>
                        <Typography variant="subtitle2">JUMLAH PENARIKAN</Typography>
                        <Typography variant="subtitle1">
                            {toRupiah(modal?.data?.amount || 0, { formal: false, spaceBeforeUnit: true, floatingPoint: 0 })}
                        </Typography>
                    </div>
                    <div>
                        <Typography variant="subtitle2">Status Penarikan</Typography>
                        <FormControl fullWidth sx={{ mt: 1 }}>
                            <FormControl fullWidth>
                                <Select
                                    id="demo-simple-select"
                                    name="status"
                                    size="small"
                                    value={status || ''}
                                    disabled={modal?.data?.status === 'Berhasil' || modal?.data?.status === 'Gagal'}
                                    onChange={(e) => setStatus(e.target.value)}
                                >
                                    <MenuItem value="Berhasil">Berhasil</MenuItem>
                                    <MenuItem value="Gagal">Gagal</MenuItem>
                                </Select>
                            </FormControl>
                        </FormControl>
                    </div>
                    {status === 'Berhasil' && (
                        <div>
                            <Typography variant="subtitle2">Lampirkan File</Typography>
                            <Grid container spacing={2}>
                                <Grid item lg={9}>
                                    <FormControl fullWidth>
                                        <TextField
                                            id="my-input"
                                            aria-describedby="my-helper-text"
                                            size="small"
                                            disabled
                                            value={media?.name || ''}
                                        />
                                    </FormControl>
                                </Grid>
                                <Grid item lg={3}>
                                    <Button variant="contained" component="label">
                                        Upload Bukti
                                        <input hidden accept=".jpg, .jpeg, .png" type="file" onChange={(e) => handleMedia(e)} />
                                    </Button>
                                </Grid>
                            </Grid>
                        </div>
                    )}
                    {status === 'Gagal' && (
                        <div>
                            <Typography variant="subtitle2">Alasan</Typography>
                            <TextField
                                style={{ marginTop: 8 }}
                                id="standard-multiline-static"
                                onChange={(e) => setReason(e.target.value)}
                                multiline
                                rows={5}
                                value={reason || ''}
                                placeholder="Alasan"
                                variant="filled"
                                fullWidth
                            />
                        </div>
                    )}
                </Stack>
            </DialogContent>
            <DialogActions sx={{ padding: 3 }}>
                <Button
                    variant="text"
                    onClick={() => {
                        setStatus(modal?.data?.status);
                        setMedia(null);
                        handleClose();
                    }}
                    fullWidth
                    disableElevation
                >
                    Tutup
                </Button>
                {modal?.data?.status === 'Pengajuan Diproses' && (
                    <Button
                        variant="contained"
                        onClick={() => handleSubmit(modal?.data?.id, { status, reason, media })}
                        fullWidth
                        disabled={status === 'Pengajuan Diproses'}
                        disableElevation
                        color="secondary"
                    >
                        Simpan
                    </Button>
                )}
            </DialogActions>
        </Dialog>
    );
};

ModalWithdrawDetail.propTypes = {
    modal: PropTypes.object,
    handleClose: PropTypes.func,
    handleSubmit: PropTypes.func
};

export default ModalWithdrawDetail;
