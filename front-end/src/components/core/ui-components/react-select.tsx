import React from 'react';
import Select, { StylesConfig, components } from 'react-select';
import { Controller, Control, FieldValues, FieldErrors } from 'react-hook-form';
import { Box, FormControl, FormHelperText, Typography } from '@mui/material';
import ReactCountryFlag from 'react-country-flag';

interface OptionType {
    value: string;
    label: string;
    rawData?: any;
}

interface ReactSelectProps {
    control: Control<FieldValues>;
    item: {
        name: string;
        label?: string;
        options: OptionType[];
        placeholder?: string;
        isSearchable?: boolean;
        width?: string;
    };
    errors: FieldErrors<FieldValues>;
}

const OptionWithFlag = (props: any) => {
    return (
        <components.Option {...props}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <ReactCountryFlag
                    countryCode={props.data.rawData?.code}
                    svg
                    style={{
                        width: '25px',
                        height: '25px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '8px',
                        border: '1px solid #e0e0e0',
                    }}
                />
                <span>{props.data.rawData?.name} ({props.data.rawData?.dialCode})</span>
            </div>
        </components.Option>
    );
};

const SingleValueWithFlag = ({ ...props }: any) => {
    const selectedOption = props.data;
    return (
        <components.SingleValue {...props}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                {selectedOption.rawData && (
                    <>
                        <ReactCountryFlag
                            countryCode={selectedOption.rawData.code}
                            svg
                            style={{
                                width: '25px',
                                height: '25px',
                                borderRadius: '50%',
                                overflow: 'hidden',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: '8px',
                                border: '1px solid #e0e0e0'
                            }}
                        />
                        <span>
                            { } {selectedOption.rawData?.dialCode}
                        </span>
                    </>
                )}
            </div>
        </components.SingleValue>
    );
};

export const ReactSelect: React.FC<ReactSelectProps> = ({ control, item, errors }) => {
    const customStyles: StylesConfig<OptionType, false> = {
        control: (base) => ({
            ...base,
            minHeight: '35px',
            borderColor: errors?.[item.name] ? '#d32f2f' : base.borderColor,
            '&:hover': {
                borderColor: errors?.[item.name] ? '#d32f2f' : '#3f51b5',
            },
        }),
        menu: (base) => ({
            ...base,
            zIndex: 9999,
            marginTop: 4,
        }),
        option: (base) => ({
            ...base,
            display: 'flex',
            alignItems: 'center',
        }),
        singleValue: (base) => ({
            ...base,
            display: 'flex',
            alignItems: 'center',
            maxWidth: 'calc(100% - 20px)',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
        }),
    };

    return (
        <Controller
            name={item.name}
            control={control}
            render={({ field }) => {
                const selectedOption = item.options.find(opt =>
                    opt.rawData?.name === field.value ||
                    opt.value === field.value
                );
                return (
                    <FormControl fullWidth error={!!errors?.[item.name]}>
                        {item.label && (
                            <Typography variant="body2" gutterBottom>
                                {item.label}
                            </Typography>
                        )}

                        <Box sx={{ width: '100%', marginBottom: "16.5px" }}>
                            <Select
                                {...field}
                                options={item.options}
                                value={selectedOption}
                                onChange={(selected) => field.onChange(selected?.value)}
                                placeholder={item.placeholder}
                                isSearchable={item.isSearchable ?? true}
                                styles={customStyles}
                                components={{
                                    Option: OptionWithFlag,
                                    SingleValue: SingleValueWithFlag,
                                    IndicatorSeparator: () => null
                                }}
                            />
                        </Box>

                        {errors?.[item.name] && (
                            <FormHelperText error>
                                {errors[item.name]?.message as string}
                            </FormHelperText>
                        )}
                    </FormControl>
                );
            }}
        />
    );
};

export default ReactSelect;