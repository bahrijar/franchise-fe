/* eslint-disable no-use-before-define */
import { useEffect, useState, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

// material-ui
import {
    Grid,
    Chip,
    IconButton,
    useMediaQuery,
    CardHeader,
    Avatar,
    Button,
    Menu,
    MenuItem,
    Backdrop,
    CircularProgress
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import MUIDataTable from 'mui-datatables';
import { Close, SearchRounded, Add, Sort, Check, MoreVert } from '@mui/icons-material';

// third party
import moment from 'moment';
import { getBannerAll, removeBanner } from 'services/banner';
import { URL_DOMAIN } from 'core/constant';

// Project Imports

// Hooks

// Components

// Assets

// Network

const Banners = () => {
    const theme = useTheme();
    const location = useLocation();
    const navigate = useNavigate();

    const [confirmDialog, setConfirmDialog] = useState({ isOpen: false, title: 'Hapus banner', labelConfirm: 'Hapus' });
    const [isLoading, setIsLoading] = useState(false);
    const [timer, setTimer] = useState(null);

    const [table, setTable] = useState({
        page: 0,
        limit: 10,
        count: 0,
        search: '',
        data: [],
        sort: '&sort=startDate:desc',
        filter: ''
    });

    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const searchRef = useRef();

    const get = async () => {
        setIsLoading(true);
        getBannerAll({ ...table, page: table.page + 1 }, (result) => {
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
            setTable({ ...table, data: res, count: meta.pagination.total });
            setIsLoading(false);
        });
    };

    useEffect(() => {
        get();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [table.filter, table.page, table.limit, table.sort, table.search]);

    const handleChangeSearch = (event) => {
        clearTimeout(timer);
        const debouncer = setTimeout(() => {
            setTable({
                ...table,
                page: 0,
                search: `&filters[title][$contains]=${event.target.value}`
            });
        }, 1000);
        setTimer(debouncer);
    };

    const handleClickResetSearch = () => {
        setTable({
            ...table,
            search: ''
        });
        searchRef.current.value = '';
    };

    const handleEdit = (id) => {
        navigate(`${location.pathname}/${id}/edit`);
    };

    const handleDelete = async (id) => {};

    const handleApprove = async (id) => {};

    // const handleFilter = () => {
    //     const cloneColumns = [...table.columns];
    //     cloneColumns[0].options.display = !cloneColumns[0].options.display;
    //     setTable({ ...table, columns: cloneColumns });
    // };

    return (
        <>
            {isLoading && (
                <Backdrop sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 9999999 }} open={isLoading}>
                    <CircularProgress color="inherit" />
                </Backdrop>
            )}

            <Grid container direction="row" rowGap={2}>
                <Grid item>
                    <Link to={`${location.pathname}/add`} style={{ textDecoration: 'none' }}>
                        <Button
                            variant="contained"
                            disableElevation
                            fullWidth
                            sx={{
                                bgcolor: theme.palette.secondary.main,
                                '&:hover': {
                                    backgroundColor: theme.palette.secondary.dark,
                                    color: theme.palette.background.paper,
                                    filter: 'brightness(1.1)'
                                }
                            }}
                            endIcon={<Add />}
                        >
                            Tambah Banner
                        </Button>
                    </Link>
                </Grid>
            </Grid>
            <br />

            <MUIDataTable
                data={table.data}
                options={{
                    filterType: 'checkbox',
                    page: table.page,
                    limit: table.limit,
                    count: table.count,
                    filter: false,
                    download: false,
                    print: false,
                    viewColumns: false,
                    searchable: false,
                    elevation: 0,
                    selectableRows: 'none', // none | single | multiple
                    search: false,
                    responsive: 'standard',
                    // jumpToPage: true,
                    serverSide: true,
                    onTableChange: (action, tableState) => {
                        const rowsPerPage = tableState.rowsPerPage || 10;
                        const page = tableState.page || 0;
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
                    },
                    customToolbarSelect: (selectedRows, displayData, setSelectedRows) =>
                        // Do something
                        ''
                }}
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
                                            avatar={<Avatar variant="square" alt="name" src={`${URL_DOMAIN}${value}`} />}
                                        />
                                    );
                                }
                                return <CardHeader sx={{ padding: 0 }} avatar={<Avatar variant="square" alt="name" />} />;
                            }
                        }
                    },
                    {
                        name: 'title',
                        label: 'Judul',
                        options: {
                            filter: true,
                            sort: true
                        }
                    },
                    {
                        name: 'startDate',
                        label: 'Tanggal Mulai',
                        options: {
                            filter: true,
                            sort: true,
                            customBodyRender: (value) =>
                                value ? (
                                    <div style={{ display: 'flex', alignItems: 'center', columnGap: 10 }}>
                                        {moment(value).format('DD MMM YYYY')}
                                    </div>
                                ) : (
                                    '-'
                                )
                        }
                    },
                    {
                        name: 'endDate',
                        label: 'Tanggal Selesai',
                        options: {
                            filter: true,
                            sort: true,
                            customBodyRender: (value) =>
                                value ? (
                                    <div style={{ display: 'flex', alignItems: 'center', columnGap: 10 }}>
                                        {moment(value).format('DD MMM YYYY')}
                                    </div>
                                ) : (
                                    '-'
                                )
                        }
                    },
                    {
                        name: 'id',
                        label: 'Status',
                        options: {
                            filter: true,
                            sort: false,
                            customBodyRender: (value, tableMeta) => {
                                const startDate = tableMeta.rowData[2];
                                const endDate = tableMeta.rowData[3];
                                const isPublished = tableMeta.rowData[5];
                                if (isPublished === null) {
                                    return <Chip label="Belum Disetujui" sx={{ bgcolor: 'warning.dark' }} />;
                                }
                                if (moment().isBetween(startDate, endDate)) {
                                    return <Chip label="Diposting" sx={{ bgcolor: 'success.dark', color: 'background.paper' }} />;
                                }
                                if (moment().isAfter(endDate)) {
                                    return <Chip label="Kedaluwarsa" />;
                                }
                                return <Chip label="Menunggu" sx={{ bgcolor: 'warning.main' }} />;
                            }
                        }
                    },
                    {
                        name: 'publishedAt',
                        label: '',
                        options: {
                            filter: false,
                            sort: false,
                            display: false
                        }
                    },
                    {
                        name: 'requestedSeller',
                        label: '',
                        options: {
                            filter: false,
                            sort: false,
                            display: false
                        }
                    },
                    {
                        name: 'id',
                        label: 'Action',
                        options: {
                            filter: false,
                            customBodyRender: (value) => (
                                <>
                                    <Button
                                        variant="outlined"
                                        color="primary"
                                        sx={{ mr: 1 }}
                                        onClick={() => navigate(`/app/banners/edit/${value}`)}
                                    >
                                        Edit
                                    </Button>
                                    <Button variant="outlined" color="error" sx={{ mr: 1 }} onClick={() => removeBanner(value, get)}>
                                        Hapus
                                    </Button>
                                </>
                            )
                        }
                    }
                ]}
            />
        </>
    );
};

export default Banners;
