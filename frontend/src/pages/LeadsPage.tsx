import {
  Box,
  Button,
  Checkbox,
  Chip,
  FormControlLabel,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Typography,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { api } from "../api/client";
import { useDebounce } from "../hooks/useDebounce";
import LeadForm from "../components/LeadForm";
import type { Lead } from "../types";

const cols = [
  "leadName",
  "companyName",
  "email",
  "phone",
  "industry",
  "country",
  "leadSource",
  "status",
  "owner",
  "expectedRevenue",
  "createdAt",
];

const columnLabels: Record<string, string> = {
  leadName: "Lead Name",
  companyName: "Company",
  email: "Email",
  phone: "Phone",
  industry: "Industry",
  country: "Country",
  leadSource: "Source",
  status: "Status",
  owner: "Owner",
  expectedRevenue: "Revenue",
  createdAt: "Created Date",
};

const statusColor: Record<string, "default" | "primary" | "success" | "warning" | "error" | "info"> = {
  New: "default",
  Contacted: "info",
  Qualified: "primary",
  Proposal: "warning",
  Won: "success",
  Lost: "error",
};

export default function LeadsPage() {
  const qc = useQueryClient();

  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<any>({});
  const [visible, setVisible] = useState<string[]>(cols);
  const [open, setOpen] = useState(false);

  const debounced = useDebounce(search);

  const params = useMemo(
    () => ({
      page,
      limit: 10,
      sortBy,
      order,
      search: debounced,
      ...filters,
    }),
    [page, sortBy, order, debounced, filters]
  );

  const { data, isLoading } = useQuery({
    queryKey: ["leads", params],
    queryFn: async () => (await api.get("/leads", { params })).data,
  });

  const create = useMutation({
    mutationFn: (body: any) => api.post("/leads", body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["leads"] });
      setOpen(false);
    },
  });

  const del = useMutation({
    mutationFn: (id: string) => api.delete(`/leads/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["leads"] }),
  });

  const sort = (c: string) => {
    setSortBy(c);
    setOrder(order === "asc" ? "desc" : "asc");
  };

  const renderCell = (lead: Lead, c: string) => {
    const value = (lead as any)[c];

    if (c === "createdAt") {
      return value ? new Date(value).toLocaleDateString() : "-";
    }

    if (c === "status") {
      return (
        <Chip
          label={value || "New"}
          size="small"
          color={statusColor[value] || "default"}
          variant="filled"
        />
      );
    }

    if (c === "expectedRevenue") {
      return value ? `₹${Number(value).toLocaleString("en-IN")}` : "₹0";
    }

    return value || "-";
  };

  return (
    <>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={800}>
            Leads
          </Typography>
          <Typography color="text.secondary">
            Manage, search, filter and track all sales leads.
          </Typography>
        </Box>

        <Button variant="contained" size="large" onClick={() => setOpen(true)}>
          Create Lead
        </Button>
      </Box>

      <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <Stack direction="row" gap={2} flexWrap="wrap">
          <TextField
            label="Search name, company, email"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            sx={{ minWidth: 260 }}
          />

          <TextField
            select
            label="Status"
            sx={{ minWidth: 170 }}
            value={filters.status || ""}
            onChange={(e) => {
              setFilters({ ...filters, status: e.target.value || undefined });
              setPage(1);
            }}
          >
            <MenuItem value="">All Status</MenuItem>
            {["New", "Contacted", "Qualified", "Proposal", "Won", "Lost"].map((s) => (
              <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
            ))}
          </TextField>

          {["industry", "leadSource", "owner", "country"].map((f) => (
            <TextField
              key={f}
              label={columnLabels[f]}
              value={filters[f] || ""}
              onChange={(e) => {
                setFilters({ ...filters, [f]: e.target.value || undefined });
                setPage(1);
              }}
              sx={{ minWidth: 170 }}
            />
          ))}

          <Button
            variant="outlined"
            onClick={() => {
              setSearch("");
              setFilters({});
              setPage(1);
            }}
          >
            Clear Filters
          </Button>
        </Stack>

        <Box mt={2}>
          <Typography fontWeight={700} mb={1}>
            Column Visibility
          </Typography>

          <Stack direction="row" gap={1} flexWrap="wrap">
            {cols.map((c) => (
              <FormControlLabel
                key={c}
                control={
                  <Checkbox
                    checked={visible.includes(c)}
                    onChange={(e) =>
                      setVisible(
                        e.target.checked
                          ? [...visible, c]
                          : visible.filter((x) => x !== c)
                      )
                    }
                  />
                }
                label={columnLabels[c]}
              />
            ))}
          </Stack>
        </Box>
      </Paper>

      <Paper sx={{ overflow: "auto", borderRadius: 3 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f5f7fb" }}>
              {visible.map((c) => (
                <TableCell key={c} sx={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                  <TableSortLabel
                    active={sortBy === c}
                    direction={sortBy === c ? order : "asc"}
                    onClick={() => sort(c)}
                  >
                    {columnLabels[c]}
                  </TableSortLabel>
                </TableCell>
              ))}
              <TableCell sx={{ fontWeight: 700 }}>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={visible.length + 1}>
                  <Typography textAlign="center" py={4}>
                    Loading leads...
                  </Typography>
                </TableCell>
              </TableRow>
            ) : data?.leads?.length ? (
              data.leads.map((lead: Lead) => (
                <TableRow key={lead._id} hover>
                  {visible.map((c) => (
                    <TableCell key={c} sx={{ whiteSpace: "nowrap" }}>
                      {renderCell(lead, c)}
                    </TableCell>
                  ))}

                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    <Button component={Link} to={`/leads/${lead._id}`}>
                      Open
                    </Button>

                    <Button
                      color="error"
                      onClick={() => {
                        if (window.confirm("Are you sure you want to delete this lead?")) {
                          del.mutate(lead._id);
                        }
                      }}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={visible.length + 1}>
                  <Box textAlign="center" py={6}>
                    <Typography variant="h6" fontWeight={700}>
                      No leads found
                    </Typography>
                    <Typography color="text.secondary" mb={2}>
                      Create your first lead or clear filters.
                    </Typography>
                    <Button variant="contained" onClick={() => setOpen(true)}>
                      Create Lead
                    </Button>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>

      <Box display="flex" gap={2} alignItems="center" mt={2}>
        <Button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          Prev
        </Button>

        <Typography>
          Page {data?.pagination?.page || 1} / {data?.pagination?.pages || 1}
        </Typography>

        <Button
          disabled={page >= (data?.pagination?.pages || 1)}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </Button>
      </Box>

      <LeadForm open={open} onClose={() => setOpen(false)} onSubmit={(f: any) => create.mutate(f)} />
    </>
  );
}