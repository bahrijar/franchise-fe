import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import { Avatar, Box, ButtonBase, Grid, Typography } from '@mui/material';

// project imports
import LogoSection from '../LogoSection';
import ProfileSection from './ProfileSection';
import NotificationSection from './NotificationSection';

// assets
import { IconMenu2 } from '@tabler/icons';
import { useEffect, useState } from 'react';
import config from 'config';
import { useDispatch, useSelector } from 'react-redux';
import { SET_TITLE } from 'store/actions';

// ==============================|| MAIN NAVBAR / HEADER ||============================== //

const Header = ({ navigation, handleLeftDrawerToggle }) => {
    const theme = useTheme();
    const state = useSelector((state) => state.customization);
    const dispatch = useDispatch();

    const [title, setTitle] = useState('');

    useEffect(() => {
        const getTitle = () => {
            console.log(document.location.pathname);
            console.log(navigation);
            console.log(config.basename);
            if (navigation[0]?.children) {
                navigation[0]?.children.filter((item) => {
                    if (item.type && item.type === 'item') {
                        if (document.location.pathname === item.url) {
                            setTitle(item.title);
                        }
                    }
                    if (item.type && item.type === 'collapse') {
                        item?.children.filter((itemC) => {
                            if (itemC.type && itemC.type === 'item') {
                                if (document.location.pathname === itemC.url) {
                                    if (itemC.title !== 'My Brand') {
                                        setTitle(`${itemC.title} ${item.title} `);
                                    } else {
                                        setTitle(`${itemC.title} `);
                                    }
                                }
                            }
                            return false;
                        });
                    }
                    return false;
                });
            }
        };
        getTitle();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [navigation, title, document.location.pathname]);

    useEffect(() => {
        dispatch({ type: SET_TITLE, title });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [title, document.location.pathname]);

    return (
        <>
            {/* logo & toggler button */}
            <Box
                sx={{
                    width: 228,
                    display: 'flex',
                    [theme.breakpoints.down('md')]: {
                        width: 'auto'
                    }
                }}
            >
                <Box component="span" sx={{ display: { xs: 'none', md: 'block' }, flexGrow: 1 }}>
                    <Grid container direction="row" justifyContent="center" alignItems="center">
                        <Grid item>
                            <LogoSection />
                        </Grid>
                    </Grid>
                </Box>
                <ButtonBase sx={{ borderRadius: '12px', overflow: 'hidden' }}>
                    <Avatar
                        variant="rounded"
                        sx={{
                            ...theme.typography.commonAvatar,
                            ...theme.typography.mediumAvatar,
                            transition: 'all .2s ease-in-out',
                            background: theme.palette.secondary.light,
                            color: theme.palette.secondary.main,
                            '&:hover': {
                                background: theme.palette.secondary.main,
                                color: theme.palette.secondary.light
                            }
                        }}
                        onClick={handleLeftDrawerToggle}
                        color="inherit"
                    >
                        <IconMenu2 stroke={1.5} size="1.3rem" />
                    </Avatar>
                </ButtonBase>
            </Box>
            <Typography variant="h3" sx={{ marginLeft: 3 }}>
                {state.title}
            </Typography>
            <Box sx={{ flexGrow: 1 }} />
            <Box sx={{ flexGrow: 1 }} />
            {/* header search */}
            {/* <SearchSection /> */}

            {/* notification & profile */}
            {/* <NotificationSection /> */}
            <ProfileSection />
        </>
    );
};

Header.propTypes = {
    handleLeftDrawerToggle: PropTypes.func,
    navigation: PropTypes.any
};

export default Header;
