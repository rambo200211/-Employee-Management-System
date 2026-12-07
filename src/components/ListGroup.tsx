import React, { useState } from 'react';
const ListGroup: React.FC = () => {
 const departments: string[] = ['Administration', 'Nursing', 'Pharmacy'];
 const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
 const handleClick = (event: React.MouseEvent<HTMLLIElement>, index: number) => {
 console.log(`Department index: ${index}`, event);
 setSelectedIndex(index);
 };
 return (
 <>
 <h3>Departments</h3>
 {departments.length === 0 ? (
 <p>No departments available.</p>
 ) : (
 <ul className="list-group">
 {departments.map((department, index) => (
 <li
 key={index}
 className={`list-group-item ${selectedIndex === index ? 'active' : ''}`}
 onClick={(e) => handleClick(e, index)}
 >
 {department}
 </li>
 ))}
 </ul>
 )}
 </>
 );
};
export default ListGroup;