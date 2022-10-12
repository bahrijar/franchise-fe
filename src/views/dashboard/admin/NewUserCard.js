import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import { Avatar, CardContent, Divider, Grid, List, ListItem, ListItemAvatar, ListItemText, Typography } from '@mui/material';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import SkeletonPopularCard from 'ui-component/cards/Skeleton/PopularCard';
import { gridSpacing } from 'store/constant';

// assets
import ChevronRightOutlinedIcon from '@mui/icons-material/ChevronRightOutlined';
import { Link } from 'react-router-dom';
import { URL_DOMAIN } from 'core/constant';

// ==============================|| DASHBOARD DEFAULT - POPULAR CARD ||============================== //

const NewUserCard = ({ isLoading, data }) => {
    const theme = useTheme();

    return (
        <>
            {isLoading ? (
                <SkeletonPopularCard />
            ) : (
                <MainCard content={false}>
                    <CardContent>
                        <Grid container spacing={gridSpacing}>
                            <Grid item xs={12}>
                                <Grid container alignContent="center" justifyContent="space-between">
                                    <Grid item>
                                        <Typography variant="h4">Pengguna Terbaru</Typography>
                                    </Grid>
                                    <Grid item>
                                        <Link to="/app/users" style={{ textDecoration: 'none' }}>
                                            <Grid container alignItems="center" justifyContent="space-between">
                                                <Grid item>
                                                    <Typography variant="h6" color={theme.palette.grey[700]}>
                                                        Lihat Semua
                                                    </Typography>
                                                </Grid>
                                                <Grid item>
                                                    <Avatar
                                                        variant="rounded"
                                                        sx={{
                                                            width: 16,
                                                            height: 16,
                                                            borderRadius: '5px',
                                                            backgroundColor: 'transparent',
                                                            color: theme.palette.grey[700],
                                                            ml: 1
                                                        }}
                                                    >
                                                        <ChevronRightOutlinedIcon fontSize="small" color="inherit" />
                                                    </Avatar>
                                                </Grid>
                                            </Grid>
                                        </Link>
                                    </Grid>
                                </Grid>
                            </Grid>
                            <Grid item xs={12} padding={0}>
                                <List sx={{ width: '100%', padding: 0 }}>
                                    {data?.map((item, index) => {
                                        const { name, image } = item;
                                        console.log(image);
                                        return (
                                            <div key={index}>
                                                <ListItem alignItems="center">
                                                    <ListItemAvatar>
                                                        <Avatar variant="circular" alt={name} src={`${URL_DOMAIN}${image}`} />
                                                    </ListItemAvatar>
                                                    <ListItemText primary={name} />
                                                </ListItem>
                                                <Divider variant="inset" component="li" />
                                            </div>
                                        );
                                    })}
                                    {data.length === 0 && <div style={{ textAlign: 'center' }}>Belum ada</div>}
                                </List>
                            </Grid>
                        </Grid>
                    </CardContent>
                </MainCard>
            )}
        </>
    );
};

NewUserCard.propTypes = {
    isLoading: PropTypes.bool,
    data: PropTypes.array
};

export default NewUserCard;
