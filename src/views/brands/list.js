import { useEffect, useRef, useState } from 'react';
import moment from 'moment';
import { getBrandAll } from 'services/brand';
import MUIDataTable from 'mui-datatables';
import MainCard from 'ui-component/cards/MainCard';
import { Avatar, Backdrop, Button, CircularProgress, Grid, IconButton } from '@mui/material';
import { URL_DOMAIN } from 'core/constant';
import { useNavigate } from 'react-router';
import TextFieldCustom from 'ui-component/TextFieldCustom';
import { Close, SearchRounded } from '@mui/icons-material';

const ListBrand = () => {
    const searchRef = useRef();

    const [brands, setBrands] = useState([]);
    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(false);
    const [timer, setTimer] = useState(null);
    const [table, setTable] = useState({
        data: [],
        page: 0,
        limit: 10,
        count: 0,
        search: '',
        sort: '&sort=createdAt&direction=desc'
    });

    const getData = () => {
        setIsLoading(true);
        getBrandAll({ ...table, page: table.page + 1 }, (result) => {
            const { data, meta } = result;
            const res = data.map((value) => {
                value = {
                    ...value,
                    image: null
                };
                if (value.Upload != null) {
                    value.image = value.Upload.path;
                }
                return value;
            });
            setIsLoading(false);
            setTable({ ...table, data: res, count: meta.pagination.total });
        }).catch((err) => {
            console.log(err);
            setIsLoading(false);
        });
    };

    useEffect(() => {
        getData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [table.page, table.limit, table.sort, table.search]);

    const edit = (id) => {
        console.log(id);
        navigate(`/app/brands/${id}`);
    };

    const handleClickResetSearch = () => {
        setTable({
            ...table,
            search: ''
        });
        searchRef.current.value = '';
    };

    const handleChangeSearch = (event) => {
        clearTimeout(timer);
        const debouncer = setTimeout(() => {
            setTable({
                ...table,
                page: 0,
                search: `&q=${event.target.value}`
            });
        }, 1000);
        setTimer(debouncer);
    };

    return (
        <>
            {isLoading && (
                <Backdrop sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 9999999 }} open={isLoading}>
                    <CircularProgress color="inherit" />
                </Backdrop>
            )}
            <Grid container direction="row" justifyContent="space-between" rowGap={2}>
                <Grid item container xs={12} md={12} lg={6} alignItems="center" spacing={2}>
                    <Grid item xs={12} md={5} lg={5}>
                        <TextFieldCustom
                            placeholder="Cari nama brand"
                            borderradius={30}
                            inputRef={searchRef}
                            style={{ width: '100% !important' }}
                            endAdornment={
                                table.search !== '' && table.search !== '&search=' ? (
                                    <IconButton onClick={handleClickResetSearch} aria-label="delete" size="small" color="error">
                                        <Close fontSize="inherit" />
                                    </IconButton>
                                ) : (
                                    <SearchRounded />
                                )
                            }
                            onChange={handleChangeSearch}
                        />
                    </Grid>
                </Grid>
            </Grid>
            <br />
            <Grid container spacing={2}>
                <Grid item xs={12} justifyItems="center" alignItems="center">
                    <MUIDataTable
                        data={table.data}
                        options={{
                            page: table.page,
                            limit: table.limit,
                            count: table.count,
                            filter: false,
                            download: false,
                            print: false,
                            viewColumns: false,
                            search: false,
                            elevation: 0,
                            selectableRows: 'none',
                            serverSide: true,
                            onTableChange: (action, tableState) => {
                                const rowsPerPage = tableState.rowsPerPage || 10;
                                const page = tableState.page || 0;
                                console.log(tableState);
                                if (action === 'changePage' || action === 'changeRowsPerPage') {
                                    setTable({
                                        ...table,
                                        page,
                                        limit: rowsPerPage
                                    });
                                }
                            },
                            onColumnSortChange: (changedColumn, direction) => {
                                setTable({
                                    ...table,
                                    sort: `&sort=${changedColumn}&direction=${direction}`
                                });
                            }
                        }}
                        columns={[
                            {
                                name: 'name',
                                label: 'Nama Brand',
                                options: {
                                    filter: true,
                                    sort: true
                                }
                            },
                            {
                                name: 'startOperation',
                                label: 'Didirikan Tgl',
                                options: {
                                    filter: true,
                                    sort: true,
                                    customBodyRender: (value) => moment(value).format('DD MMMM YYYY')
                                }
                            },
                            {
                                name: 'image',
                                label: 'Gambar',
                                options: {
                                    filter: false,
                                    sort: false,
                                    customBodyRender: (value, tableMeta, updateValue) => (
                                        <Avatar alt="Remy Sharp" src={`${URL_DOMAIN}${value}`} />
                                    )
                                }
                            },
                            {
                                name: 'totalEmployees',
                                label: 'Total Karyawan',
                                options: {
                                    filter: true,
                                    sort: true
                                }
                            },
                            {
                                name: 'id',
                                label: 'Action',
                                options: {
                                    filter: false,
                                    sort: false,
                                    customBodyRender: (value, tableMeta, updateValue) => (
                                        <>
                                            <Button variant="outlined" color="primary" sx={{ mr: 1 }} onClick={() => edit(value)}>
                                                Edit
                                            </Button>
                                        </>
                                    )
                                }
                            }
                        ]}
                    />
                </Grid>
            </Grid>
        </>
    );
};

export default ListBrand;
