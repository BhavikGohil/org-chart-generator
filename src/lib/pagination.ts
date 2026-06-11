const PAGE_HEIGHT_MM = 210; // A4 landscape height
const PAGE_WIDTH_MM = 297;

export const groupNodesByDepartment = (nodes: any[]) => {
  return nodes.reduce((acc: any, node: any) => {
    if (!acc[node.department]) acc[node.department] = [];
    acc[node.department].push(node);
    return acc;
  }, {});
};