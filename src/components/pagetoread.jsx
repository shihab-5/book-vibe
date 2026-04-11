import React, { use } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, Cell, ResponsiveContainer } from 'recharts'


const promise=fetch('/booksData.json').then(res=>res.json())

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#0088fe', '#00C49F']

// const getPath = (x, y, width, height) => {
//   const r = 8
//   return `M${x},${y + height} L${x},${y + r} Q${x},${y} ${x + r},${y} L${x + width - r},${y} Q${x + width},${y} ${x + width},${y + r} L${x + width},${y + height} Z`
// }
// hill/triangle shape
const getPath = (x, y, width, height) =>
  `M${x},${y + height}
   C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3} ${x + width / 2},${y}
   C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width},${y + height}
   Z`

export function TriangleBar(props) {
  const { fill, x, y, width, height } = props;

  if (x == null || y == null || width == null || height == null) {
    return null;
  }

  return <path d={getPath(Number(x), Number(y), Number(width), Number(height))} stroke="none" fill={fill} />;
}

const Chart = () => {
//   const [data, setData] = useState([]);
  
//   useEffect(() => {
//     fetch("/booksData.json")
//       .then(res => res.json())
//       .then(books => setData(books));
//   }, []);

const data=use(promise)
console.log(data)
  
  return (

//    <BarChart width={1200} height={500} data={data} margin={{ bottom: 60 }}>
//     <CartesianGrid strokeDasharray="3 3" />
//      <XAxis dataKey="bookName"
//   tick={{ fontSize: 11 }}
//   angle={-35}
//   textAnchor="end"
//   interval={0}
//   height={70} />
//      <YAxis />
//         <Tooltip />
//         <Legend />
//         <Bar dataKey="totalPages" fill="#8884d8" />
//    </BarChart>
<ResponsiveContainer width="100%" height={600}>
  <BarChart data={data} margin={{ bottom: 60 }}>
    <CartesianGrid strokeDasharray="3 3" vertical={false} />
    <XAxis
      dataKey="bookName"
      tick={{ fontSize: 11 }}
      angle={-35}
      textAnchor="end"
      interval={0}
      height={70}
    />
    <YAxis />
    <Tooltip />
    <Legend />
    <Bar dataKey="totalPages" shape={<TriangleBar />} label={{ position: 'top', fontSize: 12, fill: '#ff7300' }}>
      {data.map((entry, index) => (
        <Cell key={index} fill={COLORS[index % COLORS.length]} />
      ))}
    </Bar>
  </BarChart>
</ResponsiveContainer>
  )
};

export default Chart;