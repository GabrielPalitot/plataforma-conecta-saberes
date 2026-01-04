'use client';

import { InputAdornment, TextField, TextFieldProps } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';

type SearcherProps = Omit<TextFieldProps, 'value' | 'onChange'> & {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function Searcher({ value, onChange, placeholder = 'Buscar...', ...rest }: SearcherProps) {
  return (
    <TextField
      placeholder={placeholder}
      variant="outlined"
      size="small"
      fullWidth
      value={value}
      onChange={(e) => onChange(e.target.value)}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon sx={{ color: 'background.default' }} />
          </InputAdornment>
        ),
      }}
      sx={{
        '& .MuiOutlinedInput-root': {
          backgroundColor: 'background.paper',
          '& fieldset': {
            borderColor: '#e0e0e0',
          },
        },
      }}
      {...rest}
    />
  );
}
