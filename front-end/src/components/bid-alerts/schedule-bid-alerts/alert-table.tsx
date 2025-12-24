import { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import { TrashSimple } from "@phosphor-icons/react/dist/ssr/TrashSimple";
import { FormControlLabel, Switch } from '@mui/material';
import { useBidAlert } from '@/store/bid-alert-provider/hook';
import { useTranslation } from 'react-i18next';


interface Column {
    id: 'scheduled_searches' | 'notice_type' | 'frequency' | 'active' | 'hidden';
    label: string;
    minWidth?: number;
    align?: 'center';
    format?: (value: number) => string;
}

const columns: readonly Column[] = [
    { id: 'scheduled_searches', label: 'Scheduled Searches', minWidth: 400 },
    { id: 'notice_type', label: 'Notice Type', minWidth: 100, align: 'center' },
    {
        id: 'frequency',
        label: 'Frequency',
        minWidth: 100,
        align: 'center'
    },
    {
        id: 'active',
        label: 'Active',
        minWidth: 100,
        align: 'center'
    },
    {
        id: 'hidden',
        label: '',
        minWidth: 80,
        align: 'center'
    },
];

interface Data {
    scheduled_searches: string;
    notice_type: string;
    frequency: string;
    active: any;
    hidden: any;
}

function createData(
    scheduled_searches: string,
    notice_type: string,
    frequency: string,
    active: any,
    hidden: any
): Data {
    return { scheduled_searches, notice_type, frequency, active, hidden };
}

export default function AlertTable() {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const { bidAlert, loading, getBidAlertData, deleteBidAlertData, updateBidAlertData } = useBidAlert();
    const { t } = useTranslation();

    const handleChangePage = (_: any, newPage: number) => {
        setPage(newPage);
    };

    useEffect((): any => {
        if (!bidAlert && !loading)
            getBidAlertData();
    });

    const handleItemClick = (evt: any) => {
        evt.stopPropagation();
        const id = evt.currentTarget.id;
        deleteBidAlertData(id);
    }

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };

    const setLoading = (evt: any, active: boolean) => {
        const data = {
            id: evt.currentTarget.id,
            active: !active
        }
        updateBidAlertData(data);
    }

    const rows: any = [];
    if (bidAlert && Array.isArray(bidAlert)) {
        for (const item of bidAlert) {
            const bidRow = createData(
                item.search_query,
                t(item.notice_types),
                t(item.frequency),
                <FormControlLabel
                    sx={{ display: 'block' }}
                    control={
                        <Switch
                            id={item.documentId}
                            checked={item.active}
                            onChange={(evt) => setLoading(evt, item.active)}
                            name="loading"
                            color="default"
                        />
                    }
                    label="" />,
                <TrashSimple
                    onClick={handleItemClick}
                    id={item.documentId}
                    size={18}
                    color="#667085"
                    weight="fill" />)
            rows.push(bidRow)
        }
    }

    return (
        <Paper sx={{ width: '100%', overflow: 'hidden' }}>
            <TableContainer sx={{ maxHeight: 440 }}>
                <Table stickyHeader aria-label="sticky table">
                    <TableHead>
                        <TableRow>
                            {columns.map((column) => (
                                <TableCell
                                    key={column.id}
                                    align={column.align}
                                    style={{ minWidth: column.minWidth }}
                                >
                                    {column.label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows
                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            .map((row: any, index: any) => {
                                return (
                                    <TableRow hover role="checkbox" tabIndex={-1} key={index}>
                                        {columns.map((column) => {
                                            const value = row[column.id];
                                            return (
                                                <TableCell key={column.id} align={column.align}>
                                                    {column.format && typeof value === 'number'
                                                        ? column.format(value)
                                                        : value}
                                                </TableCell>
                                            );
                                        })}
                                    </TableRow>
                                );
                            })}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25, 100]}
                component="div"
                count={rows.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </Paper>
    );
}
