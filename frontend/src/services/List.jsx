import styled from "styled-components";

const TableContainer = styled.div`
  width: 100%;
  max-width: 100%;
  min-height: 300px;
  height: 70vh;
  overflow-y: auto;
  border: 1px solid white;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  color: white;
  text-align: left;
`;

const TableHead = styled.thead`
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(5px);
  position: sticky;
  top: 0;
  z-index: 1;
`;

const TableRow = styled.tr`
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }
`;

const TableHeader = styled.th`
  padding: 10px;
  border-bottom: 1px solid white;
`;

const TableCell = styled.td`
  padding: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
`;

const ActionButton = styled.button`
  margin-right: 5px;
  padding: 5px 10px;
  background: rgba(255,255,255,0.2);
  color: white;
  border: 1px solid white;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background: rgba(255,255,255,0.4);
  }
`;

const List = ({ data, rowMap, actions = [] }) => {
  if (!data?.length) return <p>Nenhum dado encontrado...</p>;

  const columns = Object.keys(rowMap);

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableHeader key={col}>
                {typeof rowMap[col] === "string"
                  ? rowMap[col]
                  : rowMap[col].label}
              </TableHeader>
            ))}
            {actions.length > 0 && <TableHeader>Ações</TableHeader>}
          </TableRow>
        </TableHead>

        <tbody>
          {data.map((item) => (
            <TableRow key={item.id}>
              {columns.map((col) => {
                const config = rowMap[col];

                if (typeof config === "string") {
  
                  const value = col.includes('.') 
                    ? col.split('.').reduce((acc, key) => acc?.[key], item)
                    : item[col];

                  return <TableCell key={col}>{value ?? "-"}</TableCell>;
                }

                return <TableCell key={col}>{item[col] ?? "-"}</TableCell>;
              })}

              {actions.length > 0 && (
                <TableCell>
                  {actions.map(({ label, onClick }) => (
                    <ActionButton
                      key={label}
                      onClick={() => onClick(item)}
                    >
                      {label}
                    </ActionButton>
                  ))}
                </TableCell>
              )}
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
};

export default List;
