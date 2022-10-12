import { useEffect, useRef, useState } from 'react';
import moment from 'moment';
import MUIDataTable from 'mui-datatables';
import MainCard from 'ui-component/cards/MainCard';
import { Avatar, Backdrop, Button, CardHeader, CircularProgress, Grid, IconButton } from '@mui/material';
import { URL_DOMAIN } from 'core/constant';
import { useNavigate } from 'react-router';
import { getUserAll } from 'services/user';
import TextFieldCustom from 'ui-component/TextFieldCustom';
import { Close, SearchRounded } from '@mui/icons-material';

const ListUserPage = () => {
    const navigate = useNavigate();

    const searchRef = useRef();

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
        getUserAll({ ...table, page: table.page + 1 }, (result) => {
            const { data, meta } = result;
            console.log(result);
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
            setTable({ ...table, data: res, count: meta.pagination.total });
            setIsLoading(false);
        });
    };

    useEffect(() => {
        getData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [table.page, table.limit, table.sort, table.search]);

    const edit = (id) => {
        console.log(id);
        navigate(`/app/users/${id}`);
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
                search: `&filters[col][name]=${event.target.value}&filters[col][email]=${event.target.value}`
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
                            placeholder="Cari User"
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
                        columns={[
                            {
                                name: 'image',
                                label: 'Gambar',
                                options: {
                                    filter: true,
                                    sort: false,
                                    customBodyRender: (value) => {
                                        if (value !== null) {
                                            return (
                                                <CardHeader
                                                    sx={{ padding: 0 }}
                                                    avatar={<Avatar variant="circular" alt="name" src={`${URL_DOMAIN}${value}`} />}
                                                />
                                            );
                                        }
                                        return <CardHeader sx={{ padding: 0 }} avatar={<Avatar variant="circular" alt="name" />} />;
                                    }
                                }
                            },
                            {
                                name: 'name',
                                label: 'Nama Lengkap',
                                options: {
                                    filter: true,
                                    sort: true
                                }
                            },
                            {
                                name: 'email',
                                label: 'Email',
                                options: {
                                    filter: true,
                                    sort: true
                                }
                            },
                            {
                                name: 'role',
                                label: 'Role',
                                options: {
                                    filter: false
                                }
                            },
                            {
                                name: 'id',
                                label: 'Action',
                                options: {
                                    filter: false,
                                    customBodyRender: (value) => (
                                        <>
                                            <Button variant="outlined" color="primary" sx={{ mr: 1 }} onClick={() => edit(value)}>
                                                Edit
                                            </Button>
                                        </>
                                    )
                                }
                            }
                        ]}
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
                    />
                </Grid>
            </Grid>
        </>
    );
};

export default ListUserPage;
