// material-ui
import { useTheme } from '@mui/material/styles';

/**
 * if you want to use image instead of <svg> uncomment following.
 *
 * import logoDark from 'assets/images/logo-dark.svg';
 * import logo from 'assets/images/logo.svg';
 *
 */
import logo from 'assets/images/logo.svg';
// ==============================|| LOGO SVG ||============================== //

const Logo = ({ width = 50 }) => <img src={logo} alt="bukafranchise-logo" width={width} />;
export default Logo;
