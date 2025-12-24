import * as React from 'react';
import { CSVLink } from "react-csv";
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Paper from '@mui/material/Paper';
import { visuallyHidden } from '@mui/utils';
import { useSavedOpportunity } from '@/store/saved-opportunity-provider/hook';
import { TrashSimple } from '@phosphor-icons/react/dist/ssr/TrashSimple';
import { formattedDate } from '@/lib/gsa/parse';
import { Button, Stack, Tooltip } from '@mui/material';
import { DownloadSimple } from '@phosphor-icons/react/dist/ssr/DownloadSimple';
import autoTable, { CellInput } from 'jspdf-autotable';
import { jsPDF } from 'jspdf';

interface Data {
    id: number;
    title: string;
    solicitation_number: string;
    due_date: string;
    last_updated: string;
    hidden: any
}

function createData(
    id: number,
    title: string,
    solicitation_number: string,
    due_date: string,
    last_updated: string,
    hidden: any
): Data {
    return {
        id,
        title,
        solicitation_number,
        due_date,
        last_updated,
        hidden
    };
}

function descendingComparator<T>(a: T, b: T, orderBy: keyof T) {
    if (b[orderBy] < a[orderBy]) {
        return -1;
    }
    if (b[orderBy] > a[orderBy]) {
        return 1;
    }
    return 0;
}

type Order = 'asc' | 'desc';

function getComparator<Key extends keyof any>(
    order: Order,
    orderBy: Key,
): (
    a: { [key in Key]: number | string },
    b: { [key in Key]: number | string },
) => number {
    return order === 'desc'
        ? (a, b) => descendingComparator(a, b, orderBy)
        : (a, b) => -descendingComparator(a, b, orderBy);
}

interface HeadCell {
    disablePadding: boolean;
    id: keyof Data;
    label: string;
    numeric: boolean;
}

const headCells: readonly HeadCell[] = [
    {
        id: 'title',
        numeric: false,
        disablePadding: true,
        label: 'Title',
    },
    {
        id: 'solicitation_number',
        numeric: false,
        disablePadding: false,
        label: 'Solicitation Number',
    },
    {
        id: 'due_date',
        numeric: true,
        disablePadding: false,
        label: 'Due Date',
    },
    {
        id: 'last_updated',
        numeric: true,
        disablePadding: false,
        label: 'Last Updated',
    },
    {
        id: 'hidden',
        numeric: true,
        disablePadding: false,
        label: '',
    },
];

interface EnhancedTableProps {
    onRequestSort: (event: React.MouseEvent<unknown>, property: keyof Data) => void;
    order: Order;
    orderBy: string;
    rowCount: number;
}

function EnhancedTableHead(props: EnhancedTableProps) {
    const { order, orderBy, onRequestSort } =
        props;
    const createSortHandler =
        (property: keyof Data) => (event: React.MouseEvent<unknown>) => {
            onRequestSort(event, property);
        };

    return (
        <TableHead>
            <TableRow>
                {headCells.map((headCell) => (
                    <TableCell
                        key={headCell.id}
                        align={headCell.numeric ? 'left' : 'left'}
                        padding={headCell.disablePadding ? 'none' : 'normal'}
                        sortDirection={orderBy === headCell.id ? order : false}
                        sx={{ paddingLeft: "10px" }}
                    >
                        <TableSortLabel
                            active={orderBy === headCell.id}
                            direction={orderBy === headCell.id ? order : 'asc'}
                            onClick={createSortHandler(headCell.id)}
                        >
                            {headCell.label}
                            {orderBy === headCell.id ? (
                                <Box component="span" sx={visuallyHidden}>
                                    {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                                </Box>
                            ) : null}
                        </TableSortLabel>
                    </TableCell>
                ))}
            </TableRow>
        </TableHead>
    );
}

export default function OpportunityTable() {
    const [order, setOrder] = React.useState<Order>('asc');
    const [orderBy, setOrderBy] = React.useState<keyof Data>('last_updated');
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);
    const { opportunity, getOpportunityData, deleteOpportunityData } = useSavedOpportunity();

    React.useEffect((): any => {
        getOpportunityData();
    }, []);

    const rows: any = [];

    if (opportunity && Array.isArray(opportunity)) {
        opportunity.map((val: any) => {
            rows.push(createData(
                val.id,
                val.title,
                val.solicitation_number,
                val.due_date,
                val.last_updated,
                <Tooltip title="Delete">
                    <TrashSimple onClick={(evt) => { handleDeleteCell(evt) }} id={val.documentId} size={18} color="#667085" weight="fill" />
                </Tooltip>))
        })
    }

    const handleRequestSort = (
        event: React.MouseEvent<unknown>,
        property: keyof Data,
    ) => {
        console.log(event)
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handleChangePage = (event: any, newPage: number) => {
        event.stopPropagation();
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    // Avoid a layout jump when reaching the last page with empty rows.
    const emptyRows =
        page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

    const handleDeleteCell = (evt: any) => {
        evt.stopPropagation();
        const deleteId = evt.currentTarget.id
        deleteOpportunityData(deleteId)
    }

    const handleExportRows = (rows: []) => {
        const doc = new jsPDF();
        doc.setFontSize(12);
        // Convert rows to array format for jspdf-autotable
        const tableData = rows.map(row => {
            return Object.values(row)
        });
        const headers = Object.keys({
            id: "id", title: "title",
            solicitation_number: "solicitation_number",
            due_date: "due_date", last_updated: "last_updated"
        });

        // Generate table
        autoTable(doc, {
            head: [headers],
            body: tableData as CellInput[][],
        });

        doc.save("table-data.pdf");
    };

    return (
        <Box sx={{ width: '100%' }}>
            <Paper sx={{ width: '100%', mb: 2 }}>
                <TableContainer>
                    <Table
                        sx={{ minWidth: 750 }}
                        aria-labelledby="tableTitle"
                    >
                        <EnhancedTableHead
                            order={order}
                            orderBy={orderBy}
                            onRequestSort={handleRequestSort}
                            rowCount={rows.length}
                        />
                        <TableBody>
                            {rows.sort(getComparator(order, orderBy))
                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row: any, index: number) => {
                                    const labelId = `enhanced-table-checkbox-${index}`;
                                    return (
                                        <TableRow
                                            hover
                                            role="checkbox"
                                            tabIndex={-1}
                                            key={row.id}
                                            sx={{ cursor: 'pointer' }}
                                        >
                                            <TableCell
                                                component="th"
                                                id={labelId}
                                                scope="row"
                                                padding="none"
                                                align="left"
                                                sx={{ paddingLeft: "10px" }}
                                            >
                                                {row.title}
                                            </TableCell>
                                            <TableCell align="left">{row.solicitation_number}</TableCell>
                                            <TableCell align="left">{formattedDate(row.due_date)}</TableCell>
                                            <TableCell align="left">{formattedDate(row.last_updated)}</TableCell>
                                            <TableCell align="left">{row.hidden}</TableCell>
                                        </TableRow>
                                    );
                                })}
                            {emptyRows > 0 && (
                                <TableRow>
                                    <TableCell colSpan={6} />
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
                <TablePagination
                    rowsPerPageOptions={[5, 10, 25, 50, 100]}
                    component="div"
                    count={rows.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Paper>
            {
                opportunity && Array.isArray(opportunity) && <Stack width={"50%"} display={'inline-block'}>
                    <CSVLink data={opportunity} filename="opportunity.csv">
                        <Button variant="contained" startIcon={<DownloadSimple size={32} />} >
                            Export CSV
                        </Button>
                    </CSVLink>
                    <Button
                        variant="contained"
                        disabled={!rows}
                        //export all rows, including from the next page, (still respects filtering and sorting)
                        onClick={() =>
                            handleExportRows(rows)
                        }
                        startIcon={<DownloadSimple size={32} />}
                        sx={{ marginLeft: "6px" }}
                    >
                        Export PDF
                    </Button>
                </Stack>
            }

        </Box >
    );
}