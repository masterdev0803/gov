import { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import { useNewAlert } from '@/store/new-alert-provider/hook';
import { TrashSimple } from '@phosphor-icons/react/dist/ssr/TrashSimple';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/auth/hooks';
import { FormControlLabel, Switch } from '@mui/material';

interface Column {
    id: 'title' | 'solicitation_number' | 'type' | 'posted_date' | 'response_deadline' | 'archive_date' | 'read_status' | 'hidden_view' | 'hidden_delete';
    label: string;
    minWidth?: number;
    align?: 'center';
    format?: (value: number) => string;
}

const columns: readonly Column[] = [
    { id: 'title', label: 'Title', minWidth: 100 },
    { id: 'solicitation_number', label: 'Solicitation Number', minWidth: 100, align: 'center' },
    {
        id: 'type',
        label: 'Type',
        minWidth: 80,
        align: 'center'
    },
    {
        id: 'posted_date',
        label: 'Posted Date',
        minWidth: 80,
        align: 'center'
    },
    {
        id: 'response_deadline',
        label: 'Response Deadline',
        minWidth: 80,
        align: 'center'
    },
    {
        id: 'archive_date',
        label: 'Archive Date',
        minWidth: 80,
        align: 'center'
    },
    {
        id: 'read_status',
        label: 'Read Status',
        minWidth: 80,
        align: 'center'
    },
    {
        id: 'hidden_view',
        label: '',
        minWidth: 80,
        align: 'center'
    }
];

interface Data {
    title: string;
    solicitation_number: string;
    type: string;
    posted_date: string;
    response_deadline: string;
    archive_date: string;
    read_status: any;
    hidden_view: any;
}

function createData(
    title: string,
    solicitation_number: string,
    type: string,
    posted_date: string,
    response_deadline: string,
    archive_date: string,
    read_status: any,
    hidden_view: any
): Data {
    return {
        title,
        solicitation_number,
        type,
        posted_date,
        response_deadline,
        archive_date,
        read_status,
        hidden_view
    };
}

export default function NewAlertsTable() {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const { newAlert, loading, getNewAlertData, deleteNewAlertData, updateNewAlertData } = useNewAlert();
    const { t } = useTranslation();
    const { auth } = useAuth();

    useEffect((): any => {
        if (auth && !newAlert && !loading)
            getNewAlertData(auth?.user?.id);
    });

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };

    const handleChangePage = (_: any, newPage: number) => {
        setPage(newPage);
    };

    const handleItemClick = (evt: any) => {
        evt.stopPropagation();
        const id = evt.currentTarget.id;
        deleteNewAlertData(id);
    }

    const setLoading = (evt: any, active: boolean) => {
        const data = {
            id: evt.currentTarget.id,
            active: !active
        }
        updateNewAlertData(data.id, data.active);
    }

    const rows = [];
    if (newAlert && Array.isArray(newAlert)) {
        for (const item of newAlert) {
            const bidRow = createData(
                item.title,
                item.solicitation_number,
                t(item.type),
                item.posted_date,
                item.response_deadline,
                item.archive_date,
                item.read && < FormControlLabel
                    sx={{ display: 'block' }}
                    control={
                        < Switch
                            id={item.documentId}
                            checked={item.active}
                            onChange={
                                (evt) => setLoading(evt, item.active)
                            }
                            name="loading"
                            color="default"
                        />
                    }
                    label="" />
                ,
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
