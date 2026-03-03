import React from 'react'

const TableRow = ({user}) => {
  const{image}=user
  return (
     <tr className="border-b border-gray-800 text-sm text-gray-200">
      
      {/* Client */}
      <td className="py-3">
        <div className="flex items-center gap-3">
          <img
            src={user.avatar_url}
            alt={user.login}
            className="w-10 h-10 rounded-full"
          />
          <span className="font-medium">{user.login}</span>
        </div>
      </td>

      {/* Amount */}
      <td className="py-3">₹ ---</td>

      {/* Status */}
      <td className="py-3 text-green-400">Active</td>

      {/* Date */}
      <td className="py-3 text-gray-400">06/12/2025</td>
    </tr>
  )
}

export default TableRow 