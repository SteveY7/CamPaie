import React, { createContext, useState, useContext, useEffect } from 'react';
import { companyService } from '../services/api';

const CompanyContext = createContext();

export const CompanyProvider = ({ children }) => {
  const [companies, setCompanies] = useState([]);
  const [selectedCompany, setSelectedCompanyState] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCompanies();
  }, []);

  const loadCompanies = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await companyService.list();
      setCompanies(response.data);

      const savedCompanyId = localStorage.getItem('selectedCompanyId');
      if (savedCompanyId) {
        const company = response.data.find((c) => c.id === savedCompanyId);
        if (company) {
          setSelectedCompanyState(company);
        }
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Erreur lors du chargement des entreprises';
      setError(message);
      console.error('Load companies error:', err);
    } finally {
      setLoading(false);
    }
  };

  const selectCompany = (company) => {
    try {
      setSelectedCompanyState(company);
      localStorage.setItem('selectedCompanyId', company.id);
    } catch (err) {
      console.error('Select company error:', err);
    }
  };

  const createCompany = async (data) => {
    try {
      setError(null);
      const response = await companyService.create(data);
      setCompanies([...companies, response.data]);
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || 'Erreur lors de la création';
      setError(message);
      throw err;
    }
  };

  const updateCompany = async (id, data) => {
    try {
      setError(null);
      const response = await companyService.update(id, data);
      setCompanies(companies.map((c) => (c.id === id ? response.data : c)));
      if (selectedCompany?.id === id) {
        setSelectedCompanyState(response.data);
      }
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || 'Erreur lors de la mise à jour';
      setError(message);
      throw err;
    }
  };

  const deleteCompany = async (id) => {
    try {
      setError(null);
      await companyService.delete(id);
      setCompanies(companies.filter((c) => c.id !== id));
      if (selectedCompany?.id === id) {
        setSelectedCompanyState(null);
        localStorage.removeItem('selectedCompanyId');
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Erreur lors de la suppression';
      setError(message);
      throw err;
    }
  };

  const value = {
    companies,
    selectedCompany,
    loading,
    error,
    loadCompanies,
    selectCompany,
    createCompany,
    updateCompany,
    deleteCompany,
  };

  return <CompanyContext.Provider value={value}>{children}</CompanyContext.Provider>;
};

export const useCompany = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompany must be used within CompanyProvider');
  }
  return context;
};
