import fetch from '@/config/fetch';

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
    portWarehouseLedgerGenerate = (data) => fetch('/platform/settlement/portAndWarehouse/addStandingBook', data, 'GET'),
    generateAccountByDifferenceBatch = data => fetch('/platform/settlement/portAndWarehouse/submit', data, 'POST');

