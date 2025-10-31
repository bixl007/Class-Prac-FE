import React from 'react';

class Navbar extends React.Component {
    render() {
        const {name, links} = this.props;
        return (
            <nav className="flex justify-between items-center bg-blue-600 text-white p-4 ">
                <h1 className="font-bold text-xl">{name}</h1>
                <ul className="flex space-x-6">
                    {links.map(link => (
                        <li key={link} className="hover:bg-blue-700 px-3 py-2 rounded cursor-pointer ">
                            {link}
                        </li>
                    ))}
                </ul>
            </nav>
        )
    }
}

export default Navbar;