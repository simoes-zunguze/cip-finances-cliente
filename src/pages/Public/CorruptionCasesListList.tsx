import React, { useEffect, useState } from 'react';
import { ICorruptionCaseDTO } from '../../types/ICorruptionCase';
import axios from 'axios';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { provinces } from '../../types';
import { useSelector } from 'react-redux';
import { Reducers } from '../../store/reducers';

// import { Container } from './styles';

const CategoryList: React.FC = () => {
  const API_URL = useSelector((state: Reducers) => state.util.apiUrl);
  const PATH = 'corruption-case';
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [corruptionCases, setCorruptionCases] = useState<ICorruptionCaseDTO[]>(
    []
  );
  console.log(searchParams.get('province'));

  const getList = async () => {
    const courtId = searchParams.get('courtId');
    const province = searchParams.get('province');
    const categoryId = searchParams.get('categoryId');
    if (
      searchParams.get('province') === null ||
      searchParams.get('court') === null ||
      searchParams.get('category') === null
    ) {
      try {
        const result = await axios.get(`${API_URL}/${PATH}`);
        setCorruptionCases(result.data);
        console.log(result.data);
      } catch (error) {
        console.error(error);
      }
    } else {
      try {
        const result = await axios.get<ICorruptionCaseDTO[]>(
          `${API_URL}/search?courtId=${courtId}&province=${province}&categoryId=${categoryId}`
        );
        setCorruptionCases(result.data);
      } catch (error) {
        console.error(error);
      }
    }
  };

  useEffect(() => {
    getList();
  }, []);

  return (
    <div className="content-details">
      <div className="col flex-1">
        <div className="_card">
          {/* <div>
            <div className="search-bar-wrapper">
              <i className="fa fa-search"></i>
              <input className="search-bar" type="text" />
            </div>
            <div className="filter">
              Província:
              <select name="" id="">
                {provinces.map((province) => (
                  <option key={province.value}>{province.name}</option>
                ))}
              </select>
            </div>
          </div> */}

          <div className="_card-header">Lista de todos Processos111</div>
          <div className="_card-body">
            <div className="faze-list">
              {corruptionCases.map((corruptionCase) => {
                return (
                  <div
                    className="item"
                    key={corruptionCase.id}
                    onClick={() => {
                      // setCorruptionCase(corruptionCase);
                      // setShowCorruptionCase(true);
                      navigate('/public/corruption-case/' + corruptionCase.id);
                    }}
                  >
                    ({corruptionCase.process_number}){corruptionCase.title}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryList;
