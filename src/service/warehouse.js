import fetch from '@/config/fetch';
import fetchNew from '@/config/fetchNew';

export const
  getSupplier = (data) => fetch('/platform/warehouseManagement/getSupplier', data, 'GET'),
  getName = (data) => fetch('/platform/portWarehouseCost/getName', data, 'GET'),
  getSupplierById = (data) => fetch('/platform/portWarehouseCost/getSupplier', data, 'GET'),
  getTaskType = (data) => fetch('/platform/portWarehouseCost/getTaskType', data, 'GET'),
  // 基础档案-库房管理-START
  warehouseManagementList = (data) => fetch('/platform/warehouseManagement/getPage', data, 'GET'),
  warehouseManagementAdd = (data) => fetch('/platform/warehouseManagement/add', data, 'POST'),
  warehouseManagementUpdate = (data) => fetch('/platform/warehouseManagement/update', data, 'POST'),
  warehouseManagementDetail = (id) => fetch(`/platform/warehouseManagement/detail?id=${id}`, {}, 'GET'),
  warehouseManagementDel = (id) => fetch(`/platform/warehouseManagement/delete?id=${id}`, {}, 'POST'),
  // 基础档案-库房管理-END
  // 整车物流-库房管理-港口库房费用-START
  portWarehouseCostList = (data) => fetch('/platform/portWarehouseCost/getPage', data, 'GET'),
  portWarehouseCostAdd = (data) => fetch('/platform/portWarehouseCost/add', data, 'POST'),
  portWarehouseCostUpdate = (data) => fetch('/platform/portWarehouseCost/update', data, 'POST'),
  portWarehouseCostDetail = (id) => fetch(`/platform/portWarehouseCost/detail?id=${id}`, {}, 'GET'),
  portWarehouseCostDel = (id) => fetch(`/platform/portWarehouseCost/delete?id=${id}`, {}, 'POST'),
  portWarehouseCostSubmit = (id) => fetch(`/platform/portWarehouseCost/submit?ids=${id}`, {}, 'POST'),
  // 整车物流-库房管理-港口库房费用-END
  // 财务管理-收入价格设置-港口库房价格设置-START
  portWarehouseConsignorPriceSettingList = (data) => fetch('/platform/price/consignor/portAndWarehouse/pageList', data, 'GET'),
  portWarehouseConsignorPriceSettingAdd = (data) => fetch('/platform/price/consignor/portAndWarehouse/addPricePortAndWarehouse', data, 'POST'),
  portWarehouseConsignorPriceSettingUpdate = (data) => fetch('/platform/price/consignor/portAndWarehouse/update', data, 'POST'),
  portWarehouseConsignorPriceSettingDetail = (id) => fetch(`/platform/price/consignor/portAndWarehouse/detail/${id}`, {}, 'GET'),
  portWarehouseConsignorPriceSettingPerfect = (data) => fetch(`/platform/price/consignor/portAndWarehouse/perfectPrice${data}`, {}, 'POST'),
  portWarehouseConsignorPriceSettingEnableOrDisabled = (data) => fetch(`/platform/price/consignor/portAndWarehouse/statusSettings?ids=${data.ids}`, {}, 'POST'),
  portWarehouseConsignorPriceSettingDelete = (id) => fetch(`/platform/price/consignor/portAndWarehouse/delete/${id}`, {}, 'POST'),
  // 财务管理-收入价格设置-港口库房价格设置-END
  // 财务管理-支出价格设置-港口库房价格设置-START
  portWarehouseSupplierPriceSettingList = (data) => fetch('/platform/price/supplier/portAndWarehouse/pageList', data, 'GET'),
  portWarehouseSupplierPriceSettingAdd = (data) => fetch('/platform/price/supplier/portAndWarehouse/addPricePortAndWarehouse', data, 'POST'),
  portWarehouseSupplierPriceSettingUpdate = (data) => fetch('/platform/price/supplier/portAndWarehouse/update', data, 'POST'),
  portWarehouseSupplierPriceSettingDetail = (id) => fetch(`/platform/price/supplier/portAndWarehouse/detail/${id}`, {}, 'GET'),
  portWarehouseSupplierPriceSettingPerfect = (data) => fetch(`/platform/price/supplier/portAndWarehouse/perfectPrice${data}`, {}, 'POST'),
  portWarehouseSupplierPriceSettingEnableOrDisabled = (data) => fetch(`/platform/price/supplier/portAndWarehouse/statusSettings?ids=${data.ids}`, {}, 'POST'),
  portWarehouseSupplierPriceSettingDelete = (id) => fetch(`/platform/price/supplier/portAndWarehouse/delete/${id}`, {}, 'POST'),
  // 财务管理-支出价格设置-港口库房价格设置-END
  // 结算管理-委托商结算管理-港口库房结算-START
  clientPortWarehouseSettlementList = (data) => fetch('/platform/settlement/consignorPortAndWarehouse/pageList', data, 'GET'),
  clientPortWarehouseSettlementRefresh = (data) => fetch('/platform/settlement/consignorPortAndWarehouse/addSettlementFreight', data, 'GET'),
  clientPortWarehouseSettlementUpdateBatchStandingBookMonth = (data) => fetch('/platform/settlement/consignorPortAndWarehouse/updateBatchStandingBookMonth', data, 'GET'),
  // 结算管理-委托商结算管理-港口库房结算-END
  // 结算管理-委托商结算管理-港口库房补结算-START
  clientPortWarehouseSettlementPage = (data) => fetch('/platform/settlement/consignorPortAndWarehouse/add/pageList', data, 'GET'),
  clientPortWarehouseSettlementAdd = (data) => fetch('/platform/settlement/consignorPortAndWarehouse/add/addSettlementFreight', data, 'POST'),
  clientUpdateBatchStandingBookMonth = (data) => fetch('/platform/settlement/consignorPortAndWarehouse/add/updateBatchStandingBookMonth', data, 'GET'),
  // 结算管理-委托商结算管理-港口库房补结算-END
  // 结算管理-供应商结算管理-港口库房结算-START
  supplierPortWarehouseSettlementList = (data) => fetch('/platform/settlement/supplierPortAndWarehouse/pageList', data, 'GET'),
  supplierPortWarehouseSettlementRefresh = (data) => fetch('/platform/settlement/supplierPortAndWarehouse/addSettlementFreight', data, 'GET'),
  supplierPortWarehouseSettlementUpdateBatchStandingBookMonth = (data) => fetch('/platform/settlement/supplierPortAndWarehouse/updateBatchStandingBookMonth', data, 'GET'),
  // 结算管理-供应商结算管理-港口库房结算-END
  // 结算管理-供应商结算管理-港口库房补结算-START
  supplierPortWarehouseSettlementPageList = (data) => fetch('/platform/settlement/supplierPortAndWarehouse/add/pageList', data, 'GET'),
  supplierPortWarehouseSettlementAddRefresh = (data) => fetch('/platform/settlement/supplierPortAndWarehouse/add/addSettlementFreight', data, 'POST'),
  // 结算管理-供应商结算管理-港口库房补结算-END
  // 结算管理-台账管理-港口库房台账-START
  portWarehouseLedgerList = (data) => fetch('/platform/settlement/portAndWarehouse/getPage', data, 'GET'),
  portWarehouseLedgerRefresh = (data) => fetch('/platform/settlement/portAndWarehouse/flashStandingBook', data, 'GET'),
  portWarehouseLedgerRefresh2 = (data) => fetchNew('/settlement/portAndWarehouse/flashStandingBook2', data, 'POST'),
  portWarehouseLedgerRefresh3 = (data) => fetchNew('/settlement/portAndWarehouse/flashStandingBook3', data, 'POST'),
  portWarehouseLedgerGenerate = (data) => fetch('/platform/settlement/portAndWarehouse/addStandingBook', data, 'GET'),
  generateAccountByDifferenceBatch = data => fetch('/platform/settlement/portAndWarehouse/submit', data, 'POST'),
  // 结算管理-台账管理-港口库房台账-END
  // 结算管理-对账管理-根据收入结算-START
  getPageList = (data) => fetch('/platform/reconciliation/management/settlement/list', data, 'POST'),
  addRevenue = (data) => fetch('/platform/reconciliation/management/settlement/add', data, 'POST'),
  getSupplierPortOtherInfo = (data) => fetch('/platform/reconciliation/management/settlement/getSupplierPortOtherInfo', data, 'GET'),
  updateRevenue = (data) => fetch('/platform/reconciliation/management/settlement/update', data, 'POST'),
  updateState = (data) => fetch('/platform/reconciliation/management/settlement/updateState', data, 'POST'),
  updateState2 = (data) => fetch('/platform/reconciliation/management/settlement/updateState2', data, 'POST'),
  deleteRevenue = (ids) => fetch(`/platform/reconciliation/management/settlement/deleteMore/${ids}`, {}, 'POST'),
  detailRevenue = (id) => fetch(`/platform/reconciliation/management/settlement/get/${id}`, {}, 'GET'),
  // 结算管理-对账管理-根据收入结算-END
  // 结算管理-对账管理-根据合同-START
  getContractPageListInfo = (data) => fetch('/platform/reconciliation/management/settlement/contract/list', data, 'POST'),
  addContracts= (data) => fetch('/platform/reconciliation/management/settlement/contract/add', data, 'POST'),
  updateContract = (data) => fetch('/platform/reconciliation/management/settlement/contract/update', data, 'POST'),
  updateContractState = (data) => fetch('/platform/reconciliation/management/settlement/contract/updateState', data, 'POST'),
  updateContractState2 = (data) => fetch('/platform/reconciliation/management/settlement/contract/updateState2', data, 'POST'),
  deleteContract = (ids) => fetch(`/platform/reconciliation/management/settlement/contract/deleteMore/${ids}`, {}, 'POST'),
  detailContract = (id) => fetch(`/platform/reconciliation/management/settlement/contract/get/${id}`, {}, 'GET'),
  // 结算管理-对账管理-根据合同-END
  // 结算管理-对账管理-根据交单-START
  getDocumentsPageList = (data) => fetch('/platform/reconciliation/management/settlement/documents/list', data, 'POST'),
  addDocuments= (data) => fetch('/platform/reconciliation/management/settlement/documents/add', data, 'POST'),
  updateDocuments = (data) => fetch('/platform/reconciliation/management/settlement/documents/update', data, 'POST'),
  updateDocumentsState = (data) => fetch('/platform/reconciliation/management/settlement/documents/updateState', data, 'POST'),
  updateDocumentsState2 = (data) => fetch('/platform/reconciliation/management/settlement/documents/updateState2', data, 'POST'),
  deleteDocuments = (ids) => fetch(`/platform/reconciliation/management/settlement/documents/deleteMore/${ids}`, {}, 'POST'),
  detailDocuments = (id) => fetch(`/platform/reconciliation/management/settlement/documents/get/${id}`, {}, 'GET');
// 结算管理-对账管理-根据交单-END


