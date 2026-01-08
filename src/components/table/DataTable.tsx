import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
  Box,
} from "@mui/material";
import type { Employee } from "../../types/filters";

interface DataTableProps {
  data: Employee[];
}

const DataTable = ({ data }: DataTableProps) => {
  return (
    <Paper elevation={2}>
      <Box p={2}>
        <Typography variant="subtitle2" color="text.secondary">
          Showing {data.length} records
        </Typography>
      </Box>

      {data.length === 0 ? (
        <Box p={4} textAlign="center">
          <Typography variant="h6" color="text.secondary">
            No results found
          </Typography>
        </Box>
      ) : (
        <TableContainer
          sx={{
            overflowX: "auto", 
          }}
        >
          <Table
            size="small"
            sx={{
              minWidth: 1400, 
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell sx={cellStyle}>Name</TableCell>
                <TableCell sx={cellStyle}>Email</TableCell>
                <TableCell sx={cellStyle}>Department</TableCell>
                <TableCell sx={cellStyle}>Role</TableCell>
                <TableCell sx={cellStyle}>City</TableCell>
                <TableCell sx={cellStyle} align="right">
                  Salary
                </TableCell>
                <TableCell sx={cellStyle} align="center">
                  Projects
                </TableCell>
                <TableCell sx={cellStyle} align="center">
                  Rating
                </TableCell>
                <TableCell sx={cellStyle}>Join Date</TableCell>
                <TableCell sx={cellStyle}>Last Review</TableCell>
                <TableCell sx={cellStyle} align="center">
                  Active
                </TableCell>
                <TableCell sx={cellStyle}>Skills</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {data.map((emp) => (
                <TableRow key={emp.id} hover>
                  <TableCell sx={cellStyle}>{emp.name}</TableCell>
                  <TableCell sx={cellStyle}>{emp.email}</TableCell>
                  <TableCell sx={cellStyle}>{emp.department}</TableCell>
                  <TableCell sx={cellStyle}>{emp.role}</TableCell>
                  <TableCell sx={cellStyle}>{emp.address.city}</TableCell>

                  <TableCell sx={cellStyle} align="right">
                    ${emp.salary.toLocaleString()}
                  </TableCell>

                  <TableCell sx={cellStyle} align="center">
                    {emp.projects}
                  </TableCell>

                  <TableCell sx={cellStyle} align="center">
                    {emp.performanceRating}
                  </TableCell>

                  <TableCell sx={cellStyle}>{emp.joinDate}</TableCell>
                  <TableCell sx={cellStyle}>{emp.lastReview}</TableCell>

                  <TableCell sx={cellStyle} align="center">
                    {emp.isActive ? "Yes" : "No"}
                  </TableCell>

                  <TableCell sx={{ ...cellStyle, minWidth: 220 }}>
                    {emp.skills.map((skill) => (
                      <Chip
                        key={skill}
                        label={skill}
                        size="small"
                        sx={{ mr: 0.5, mb: 0.5 }}
                      />
                    ))}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  );
};

export default DataTable;

const cellStyle = {
  whiteSpace: "nowrap",
  verticalAlign: "top",
};
