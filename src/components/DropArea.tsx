import React from 'react';
import NumberFormat from 'react-number-format';

type Props = {
  value: number
}
const DropArea: React.FC<Props> = ({ value }) => {
  return (
    <input type="file" id="myfile" name="myfile" />
  )
}

export default DropArea;