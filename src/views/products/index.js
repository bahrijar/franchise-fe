import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { getProducts, removeProduct } from 'services/product';
import MUIDataTable from 'mui-datatables';
import MainCard from 'ui-component/cards/MainCard';
import { Avatar, Backdrop, Button, CircularProgress, Grid, IconButton } from '@mui/material';
import { URL_DOMAIN } from 'core/constant';
import toRupiah from 'utils/toRupiah';
import useProfile from 'hooks/useProfile';
import TextFieldCustom from 'ui-component/TextFieldCustom';
import { Close, SearchRounded } from '@mui/icons-material';

const ProductsPage = () => {
    const searchRef = useRef();

    const navigate = useNavigate();
    const [profile] = useProfile();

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
        const filter = profile.role === 'seller' ? `&userId=${profile.id}` : '';
        setIsLoading(true);
        getProducts(
            { ...table, page: table.page + 1 },
            (result) => {
                const data = result.data.map((value) => {
                    value = {
                        ...value,
                        image: null,
                        brandName: value.Brand.name
                    };
                    if (value.Upload != null) {
                        value.image = value.Upload.path;
                    }
                    return value;
                });
                setTable({ ...table, data, count: result.meta.pagination.total });
                setIsLoading(false);
                // console.log(data);
            },
            filter
        ).catch((err) => {
            setIsLoading(false);
        });
    };

    useEffect(() => {
        getData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [table.page, table.limit, table.sort, table.search]);

    const hapus = (id) => {
        removeProduct(+id, getData);
    };

    const edit = (id) => {
        navigate(`/app/products/${id}`);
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
                search: `&filters[col][name]=${event.target.value}`
            });
        }, 1000);
        setTimer(debouncer);
    };

    const columns = [
        {
            name: 'name',
            label: 'Nama Produk',
            options: {
                filter: true,
                sort: true
            }
        },
        {
            name: 'price',
            label: 'Harga',
            options: {
                filter: true,
                sort: true,
                customBodyRender: (value) => <>{toRupiah(value)}</>
            }
        },
        {
            name: 'image',
            label: 'Gambar',
            options: {
                filter: false,
                sort: false,
                customBodyRender: (value) => <Avatar alt="Remy Sharp" src={`${URL_DOMAIN}${value}`} />
            }
        },
        {
            name: 'description',
            label: 'Deskripsi',
            options: {
                filter: true,
                sort: false,
                customBodyRender: (value) => `${value.substr(0, 50)}...`
            }
        },
        {
            name: `brandName`,
            label: 'Brand',
            options: {
                filter: true,
                sort: true
            }
        },
        {
            name: 'id',
            label: 'Action',
            options: {
                display: profile.role === 'seller',
                filter: false,
                sort: false,
                customBodyRender: (value) => (
                    <div>
                        <Button variant="outlined" color="primary" sx={{ mr: 1 }} onClick={() => edit(value)}>
                            Edit
                        </Button>
                        <Button variant="outlined" onClick={() => hapus(value)} color="error">
                            Hapus
                        </Button>
                    </div>
                )
            }
        }
    ];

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
                            placeholder="Cari nama produk"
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
                        columns={columns}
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
                                if (changedColumn === 'brandName') {
                                    setTable({
                                        ...table,
                                        sort: `&sort=Brand.name&direction=${direction}`
                                    });
                                } else {
                                    setTable({
                                        ...table,
                                        sort: `&sort=${changedColumn}&direction=${direction}`
                                    });
                                }
                            }
                        }}
                    />
                </Grid>
            </Grid>
        </>
    );
};

export default ProductsPage;
