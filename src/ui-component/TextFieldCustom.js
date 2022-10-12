/* eslint-disable no-nested-ternary */
/* eslint-disable jsx-a11y/label-has-associated-control */

import PropTypes from 'prop-types';

// material-ui
import { styled, alpha } from '@mui/material/styles';
import { FormControl, InputLabel, InputAdornment, Typography, TextField } from '@mui/material';

// project imports

const InputStyled = styled(TextField, { shouldForwardProp: (prop) => prop !== 'direction' })(
    ({ theme, labelspacing = 3, borderradius = 10 }) => ({
        'label + &': {
            marginTop: theme.spacing(labelspacing)
        },
        '& input': {
            color: '#030229',
            background: theme.palette.mode === 'light' ? '#FFFF' : '#2b2b2b',
            borderRadius: borderradius
        },
        '& .MuiOutlinedInput-root': {
            width: '100%',
            color: '#fff',
            borderRadius: borderradius,
            background: theme.palette.mode === 'light' ? '#FFFF' : '#2b2b2b',
            border: '1px solid #EAECEE'
            // padding: '8px 12px'
        },
        '& .Mui-focused': {
            transition: theme.transitions.create(['border-color', 'background-color', 'box-shadow']),
            // Use the system font instead of the default Roboto font.
            boxShadow: `${alpha(theme.palette.secondary.main, 0.25)} 0 0 0 0.2rem`,
            borderColor: theme.palette.secondary.main
        },
        '& .Mui-error': {
            borderColor: theme.palette.error.main
        },
        '& fieldset': {
            border: 'none'
        }
    })
);

const TextFieldCustom = ({
    id,
    type,
    variant,
    onChange,
    error = false,
    onBlur,
    onFocus,
    defValue,
    placeholder = 'Placeholder here',
    startAdornment,
    endAdornment,
    style,
    size = 'small',
    fullWidth = false,
    label = '',
    borderradius,
    children,
    labelVariant = 'h4',
    labelspacing = 3,
    labelColor = '#000000',
    styleFormControl,
    onClick,
    ...others
}) => (
    <FormControl key={id} error={error} fullWidth={fullWidth} variant="standard" sx={{ ...styleFormControl, width: '100%' }}>
        {label !== '' && (
            <InputLabel shrink htmlFor="bootstrap-input">
                <Typography variant={labelVariant} color={labelColor}>
                    {label}
                </Typography>
            </InputLabel>
        )}
        <InputStyled
            error={error}
            autoComplete="off"
            type={type}
            variant={variant}
            placeholder={placeholder}
            id={id}
            size={size}
            onChange={onChange}
            defaultValue={defValue}
            onFocus={onFocus}
            onBlur={onBlur}
            borderradius={borderradius}
            labelspacing={labelspacing}
            InputProps={{
                startAdornment: startAdornment ? <InputAdornment position="start">{startAdornment}</InputAdornment> : null,
                endAdornment: endAdornment ? <InputAdornment position="end">{endAdornment}</InputAdornment> : null
            }}
            style={style}
            onClick={onClick}
            {...others}
        />
        {children}
    </FormControl>
);

TextFieldCustom.propTypes = {
    id: PropTypes.string,
    type: PropTypes.string,
    variant: PropTypes.string,
    label: PropTypes.string,
    onChange: PropTypes.func,
    onBlur: PropTypes.func,
    onClick: PropTypes.func,
    onFocus: PropTypes.func,
    defValue: PropTypes.string || PropTypes.number,
    placeholder: PropTypes.string,
    startAdornment: PropTypes.any,
    endAdornment: PropTypes.any,
    style: PropTypes.object,
    size: PropTypes.string,
    fullWidth: PropTypes.bool,
    labelVariant: PropTypes.string,
    labelspacing: PropTypes.number,
    borderradius: PropTypes.number,
    labelColor: PropTypes.string,
    error: PropTypes.any,
    styleFormControl: PropTypes.object,
    children: PropTypes.any
};

export default TextFieldCustom;
