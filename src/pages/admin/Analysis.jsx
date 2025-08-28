import React, { useState, useEffect } from "react";
import { db } from "../../firebase";
import { collection, getDocs, query } from "firebase/firestore";
import Sidebar from "../../component/admin/Sidebar";
import Header from "../../component/admin/Header";
import PageTitle from "../../component/admin/PageTitle";
import Footer from "../../component/admin/Footer";
import { Modal } from "react-bootstrap";
import {
  Chart as ChartJS,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title
} from 'chart.js';
import { Bar, Line, Pie, Doughnut } from 'react-chartjs-2';
import { Card, Row, Col, ProgressBar, Badge, Table } from 'react-bootstrap';
import { FiTrendingUp, FiDollarSign, FiUsers, FiPackage } from 'react-icons/fi';

// Register ChartJS components
ChartJS.register(
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title
);

const Analysis = () => {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showLowStock, setShowLowStock] = useState(false);
  const [showOutOfStock, setShowOutOfStock] = useState(false);
  // Helper function to safely parse dates
  const parseFirestoreDate = (dateObj) => {
    if (!dateObj) return new Date();
    if (typeof dateObj.toDate === 'function') return dateObj.toDate();
    if (dateObj.seconds) return new Date(dateObj.seconds * 1000);
    if (dateObj instanceof Date) return dateObj;
    if (typeof dateObj === 'string') return new Date(dateObj);
    return new Date();
  };

  // Fetch all data from Firebase
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch users
        const usersQuery = query(collection(db, "users"));
        const usersSnapshot = await getDocs(usersQuery);
        const userList = usersSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          createdAt: parseFirestoreDate(doc.data().createdAt)
        }));
        setUsers(userList);

        // Fetch products
        const productsQuery = query(collection(db, "products1"));
        const productsSnapshot = await getDocs(productsQuery);
        const productList = productsSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          category: doc.data().category || 'Uncategorized',
          brand: doc.data().brand || 'No Brand'
        }));
        setProducts(productList);

        // Fetch orders
        const ordersQuery = query(collection(db, "orders"));
        const ordersSnapshot = await getDocs(ordersQuery);
        const orderList = ordersSnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
            date: parseFirestoreDate(data.date),
            amount: data.amount || 0,
            items: data.items || [],
            paymentMethod: data.paymentMethod || 'Unknown'
          };
        });
        setOrders(orderList);

        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to fetch data. Please try again.");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Helper functions for date calculations
  const getCurrentMonth = () => new Date().getMonth();
  const getCurrentYear = () => new Date().getFullYear();
  const getWeekNumber = (date) => {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
  };

  const getWeekOfMonth = (date) => {
    const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
    const offset = (date.getDay() - firstDayOfMonth.getDay() + 7) % 7;
    return Math.floor((date.getDate() + offset - 1) / 7) + 1;
  };

  // Process sales data by different time periods
  const processSalesData = () => {
    const currentYear = getCurrentYear();
    const currentMonth = getCurrentMonth();
    
    // Initialize data structures
    const monthlySales = Array(12).fill(0);
    const weeklySales = Array(5).fill(0); // 5 weeks max in a month
    const yearlySales = {};
    const brandSales = {};
    const productSales = {};
    const icecreamSales = {};
    
    // Process each order
    orders.forEach(order => {
      const orderDate = order.date;
      const orderYear = orderDate.getFullYear();
      const orderMonth = orderDate.getMonth();
      const orderWeek = getWeekNumber(orderDate);
      const orderWeekOfMonth = getWeekOfMonth(orderDate);
      const orderAmount = order.amount || 0;
      
      // Monthly sales (current year only)
      if (orderYear === currentYear) {
        monthlySales[orderMonth] += orderAmount;
      }
      
      // Weekly sales (current month only)
      if (orderYear === currentYear && orderMonth === currentMonth) {
        if (orderWeekOfMonth <= 5) {
          weeklySales[orderWeekOfMonth - 1] += orderAmount;
        }
      }
      
      // Yearly sales
      yearlySales[orderYear] = (yearlySales[orderYear] || 0) + orderAmount;
      
      // Process items in the order
      order.items.forEach(item => {
        // Product sales
        productSales[item.id] = (productSales[item.id] || 0) + (item.quantity || 1);
        
        // Find product details
        const product = products.find(p => p.id === item.id);
        if (product) {
          // Brand sales
          brandSales[product.brand] = (brandSales[product.brand] || 0) + (item.quantity || 1);
          
          // Ice cream type sales (assuming category contains ice cream types)
          if (product.category.toLowerCase().includes('ice cream')) {
            icecreamSales[product.category] = (icecreamSales[product.category] || 0) + (item.quantity || 1);
          }
        }
      });
    });
    
    // Convert to arrays for charts
    const monthlyData = Array(12).fill().map((_, i) => ({
      month: new Date(currentYear, i).toLocaleString('default', { month: 'short' }),
      sales: monthlySales[i] || 0
    }));
    
    const weeklyData = Array(5).fill().map((_, i) => ({
      week: `Week ${i + 1}`,
      sales: weeklySales[i] || 0,
      isCurrent: (i + 1) === getWeekOfMonth(new Date())
    }));
    
    const yearlyData = Object.entries(yearlySales).map(([year, sales]) => ({
      year,
      sales
    })).sort((a, b) => a.year - b.year);
    
    const brandData = Object.entries(brandSales).map(([brand, count]) => ({
      brand,
      count
    })).sort((a, b) => b.count - a.count);
    
    const productData = Object.entries(productSales).map(([id, count]) => {
      const product = products.find(p => p.id === id);
      return {
        id,
        name: product?.name || 'Unknown Product',
        count,
        category: product?.category || 'Uncategorized',
        brand: product?.brand || 'No Brand'
      };
    }).sort((a, b) => b.count - a.count);
    
    const icecreamData = Object.entries(icecreamSales).map(([type, count]) => ({
      type,
      count
    })).sort((a, b) => b.count - a.count);
    
    // Calculate total sales
    const totalSales = orders.reduce((sum, order) => sum + (order.amount || 0), 0);
    
    return {
      monthlyData,
      weeklyData,
      yearlyData,
      brandData,
      productData,
      icecreamData,
      totalSales
    };
  };
  
  const currentWeek = () => getWeekNumber(new Date());
  
  // Process user data
  const processUserData = () => {
    const currentYear = getCurrentYear();
    const monthlyUserGrowth = Array(12).fill(0);
    const loginMethods = {};
    
    users.forEach(user => {
      const userYear = user.createdAt.getFullYear();
      const userMonth = user.createdAt.getMonth();
      
      if (userYear === currentYear) {
        monthlyUserGrowth[userMonth]++;
      }
      
      const method = user.loginMethod || (user.password ? 'Email/Password' : 'Unknown');
      loginMethods[method] = (loginMethods[method] || 0) + 1;
    });
    
    const monthlyUserData = Array(12).fill().map((_, i) => ({
      month: new Date(currentYear, i).toLocaleString('default', { month: 'short' }),
      count: monthlyUserGrowth[i]
    }));
    
    return { monthlyUserData, loginMethods };
  };
  
  // Process product inventory
  const processInventoryData = () => {
    const inStock = products.filter(p => (p.qty || 0) > 0).length;
    const outOfStock = products.filter(p => (p.qty || 0) <= 0).length;
    const lowStock = products.filter(p => (p.qty || 0) > 0 && (p.qty || 0) <= 5).length;
    
    return { inStock, outOfStock, lowStock };
  };
  
  // Get all processed data
  const { 
    monthlyData, 
    weeklyData, 
    yearlyData, 
    brandData,
    productData, 
    icecreamData,
    totalSales 
  } = processSalesData();
  
  const { monthlyUserData, loginMethods } = processUserData();
  const { inStock, outOfStock, lowStock } = processInventoryData();
  
  // Top 5 selling products
  const topProducts = productData.slice(0, 5);
  
  // Top 3 ice cream types
  const topIcecream = icecreamData.slice(0, 3);
  
  // Chart configurations
  const monthlySalesChart = {
    labels: monthlyData.map(d => d.month),
    datasets: [{
      label: 'Monthly Sales (₹)',
      data: monthlyData.map(d => d.sales),
      backgroundColor: 'rgba(54, 162, 235, 0.7)',
      borderColor: 'rgba(54, 162, 235, 1)',
      borderWidth: 1
    }]
  };
  
  const weeklySalesChart = {
    labels: weeklyData.map(d => d.week),
    datasets: [{
      label: 'Weekly Sales (₹)',
      data: weeklyData.map(d => d.sales),
      backgroundColor: weeklyData.map(d => 
        d.isCurrent ? 'rgba(255, 99, 132, 0.7)' : 'rgba(75, 192, 192, 0.7)'
      ),
      borderColor: weeklyData.map(d => 
        d.isCurrent ? 'rgba(255, 99, 132, 1)' : 'rgba(75, 192, 192, 1)'
      ),
      borderWidth: 1
    }]
  };
  
  const brandSalesChart = {
    labels: brandData.map(d => d.brand),
    datasets: [{
      label: 'Items Sold by Brand',
      data: brandData.map(d => d.count),
      backgroundColor: 'rgba(153, 102, 255, 0.7)',
      borderColor: 'rgba(153, 102, 255, 1)',
      borderWidth: 1
    }]
  };
  
  const userGrowthChart = {
    labels: monthlyUserData.map(d => d.month),
    datasets: [{
      label: 'New Users',
      data: monthlyUserData.map(d => d.count),
      backgroundColor: 'rgba(255, 99, 132, 0.7)',
      borderColor: 'rgba(255, 99, 132, 1)',
      borderWidth: 1
    }]
  };
  
  const loginMethodChart = {
    labels: Object.keys(loginMethods),
    datasets: [{
      data: Object.values(loginMethods),
      backgroundColor: [
        'rgba(54, 162, 235, 0.7)',
        'rgba(255, 206, 86, 0.7)',
        'rgba(255, 99, 132, 0.7)'
      ],
      borderColor: [
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(255, 99, 132, 1)'
      ],
      borderWidth: 1
    }]
  };
  
  const inventoryChart = {
    labels: ['In Stock', 'Low Stock', 'Out of Stock'],
    datasets: [{
      data: [inStock, lowStock, outOfStock],
      backgroundColor: [
        'rgba(75, 192, 192, 0.7)',
        'rgba(255, 206, 86, 0.7)',
        'rgba(255, 99, 132, 0.7)'
      ],
      borderColor: [
        'rgba(75, 192, 192, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(255, 99, 132, 1)'
      ],
      borderWidth: 1
    }]
  };

  return (
    <div>
      <Sidebar />
      <Header />
      <div className="pc-container">
        <div className="pc-content">
          <PageTitle title="Analytics Dashboard" />
          
          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2">Loading analytics data...</p>
            </div>
          )}

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {!loading && !error && (
            <>
              {/* Sales Analysis Section */}
              <Row className="mb-4">
                <Col xl={8}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Header className="bg-white">
                      <div className="d-flex justify-content-between align-items-center">
                        <h5>Monthly Sales Trend ({getCurrentYear()})</h5>
                        <div>
                          <Badge bg="primary" className="me-2">Current: ₹{monthlyData[getCurrentMonth()].sales.toLocaleString()}</Badge> &nbsp;
                          <Badge bg="success">Total: ₹{totalSales.toLocaleString()}</Badge>
                        </div>
                      </div>
                    </Card.Header>
                    <Card.Body>
                      <Line 
                        data={monthlySalesChart}
                        options={{
                          responsive: true,
                          plugins: {
                            legend: { display: false },
                            tooltip: {
                              callbacks: {
                                label: (context) => `₹${context.raw.toLocaleString()}`
                              }
                            }
                          },
                          scales: {
                            y: {
                              beginAtZero: true,
                              ticks: {
                                callback: (value) => `₹${value.toLocaleString()}`
                              }
                            }
                          }
                        }}
                      />
                    </Card.Body>
                  </Card>
                </Col>
                <Col xl={4}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Header className="bg-white">
                      <h5>Top Selling Products</h5>
                    </Card.Header>
                    <Card.Body className="p-0">
                      <Table hover className="mb-0">
                        <thead>
                          <tr>
                            <th>Product</th>
                            <th className="text-end">Sales</th>
                          </tr>
                        </thead>
                        <tbody>
                          {topProducts.map((product, index) => (
                            <tr key={index} onClick={() => setSelectedProduct(product)} style={{ cursor: 'pointer' }}>
                              <td>
                                <div className="d-flex align-items-center">
                                  <div className="bg-light rounded p-1 me-2">
                                    <FiPackage className="text-primary" />
                                  </div>
                                  <span className="text-truncate" style={{ maxWidth: '150px' }}>{product.name}</span>
                                </div>
                              </td>
                              <td className="text-end">
                                <Badge bg="primary">{product.count}</Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
              <Row className="mb-4">
                <Col lg={6}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Header className="bg-white">
                      <h5>This Month's Weekly Sales Breakdown</h5>
                    </Card.Header>
                    <Card.Body>
                      <Bar 
                        data={weeklySalesChart}
                        options={{
                          responsive: true,
                          plugins: {
                            legend: { display: false },
                            tooltip: {
                              callbacks: {
                                label: (context) => `₹${context.raw.toLocaleString()}`
                              }
                            }
                          },
                          scales: {
                            y: {
                              beginAtZero: true,
                              ticks: {
                                callback: (value) => `₹${value.toLocaleString()}`
                              }
                            }
                          }
                        }}
                      />
                    </Card.Body>
                    <Card.Footer className="bg-white">
                      <small className="text-muted">
                        Current week: Week {weeklyData.findIndex(w => w.isCurrent) + 1} - ₹{
                          weeklyData.find(w => w.isCurrent)?.sales.toLocaleString() || 0
                        }
                      </small>
                    </Card.Footer>
                  </Card>
                </Col>
                <Col lg={6}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Header className="bg-white">
                      <h5>Brand-wise Sales</h5>
                    </Card.Header>
                    <Card.Body>
                      <Bar 
                        data={brandSalesChart}
                        options={{
                          responsive: true,
                          plugins: {
                            legend: { display: false },
                            tooltip: {
                              callbacks: {
                                label: (context) => `${context.raw} units sold`
                              }
                            }
                          },
                          scales: {
                            y: {
                              beginAtZero: true
                            }
                          }
                        }}
                      />
                    </Card.Body>
                    
                  </Card>
                </Col>
              </Row>
              

              {/* Inventory & User Analysis */}
              <Row className="mb-4">
                <Col lg={4}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Header className="bg-white">
                      <h5 className="mb-0">Inventory Status</h5>
                    </Card.Header>
                    <Card.Body className="d-flex flex-column">
                      <div style={{ height: '250px' }}>
                        <Doughnut 
                          data={inventoryChart}
                          options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                              legend: { 
                                position: 'right',
                                labels: {
                                  boxWidth: 12,
                                  padding: 20
                                }
                              }
                            }
                          }}
                        />
                      </div>
                    </Card.Body>
                    <Card.Footer className="bg-white border-top-0 pt-0">
                      <div className="d-flex flex-wrap gap-2">
                        <Badge bg="success">In Stock: {inStock}</Badge>&nbsp;
                        <Badge bg="warning">Low: {lowStock}</Badge>&nbsp;
                        <Badge bg="danger">Out Of Stock: {outOfStock}</Badge>&nbsp;
                      </div>
                    </Card.Footer>
                  </Card>
                </Col>
                
                <Col lg={4}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Header className="bg-white">
                      <h5 className="mb-0">User Growth ({getCurrentYear()})</h5>
                    </Card.Header>
                    <Card.Body className="d-flex flex-column">
                      <div style={{ height: '250px' }}>
                        <Bar 
                          data={userGrowthChart}
                          options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                              legend: { display: false }
                            },
                            scales: {
                              y: {
                                beginAtZero: true,
                                ticks: {
                                  precision: 0
                                }
                              }
                            }
                          }}
                        />
                      </div>
                    </Card.Body>
                    <Card.Footer className="bg-white">
                      <small className="text-muted">
                        Total new users this year: {monthlyUserData.reduce((sum, m) => sum + m.count, 0)}
                      </small>
                    </Card.Footer>
                  </Card>
                </Col>
                
                <Col lg={4}>
                  <Card className="border-0 shadow-sm h-100">
                    <Card.Header className="bg-white">
                      <h5 className="mb-0">User Login Methods</h5>
                    </Card.Header>
                    <Card.Body className="d-flex flex-column">
                      <div style={{ height: '250px' }}>
                        <Pie 
                          data={loginMethodChart}
                          options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                              legend: { 
                                position: 'right',
                                labels: {
                                  boxWidth: 12,
                                  padding: 20
                                }
                              }
                            }
                          }}
                        />
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              {/* Product Detail Modal */}
              {selectedProduct && (
                <Modal show={true} onHide={() => setSelectedProduct(null)} size="lg">
                  <Modal.Header closeButton>
                    <Modal.Title>Product Details: {selectedProduct.name}</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>
                    <Row>
                      <Col md={6}>
                        <h6>Product Information</h6>
                        <ul className="list-group list-group-flush">
                          <li className="list-group-item d-flex justify-content-between">
                            <span>Total Units Sold:</span>
                            <span>{selectedProduct.count}</span>
                          </li>
                          
                          <li className="list-group-item d-flex justify-content-between">
                            <span>Brand:</span>
                            <span>{selectedProduct.brand}</span>
                          </li>
                        </ul>
                      </Col>
                      <Col md={6}>
                        <h6>Monthly Sales Breakdown</h6>
                        <Bar 
                          data={{
                            labels: monthlyData.map(d => d.month),
                            datasets: [{
                              label: 'Units Sold',
                              data: Array(12).fill(0).map((_, i) => {
                                const monthOrders = orders.filter(order => 
                                  order.date.getMonth() === i && 
                                  order.date.getFullYear() === getCurrentYear()
                                );
                                return monthOrders.reduce((sum, order) => {
                                  const productInOrder = order.items.find(item => item.id === selectedProduct.id);
                                  return sum + (productInOrder?.quantity || 0);
                                }, 0);
                              }),
                              backgroundColor: 'rgba(75, 192, 192, 0.7)',
                              borderColor: 'rgba(75, 192, 192, 1)',
                              borderWidth: 1
                            }]
                          }}
                          options={{
                            responsive: true,
                            plugins: {
                              legend: { display: false }
                            }
                          }}
                        />
                      </Col>
                    </Row>
                  </Modal.Body>
                  <Modal.Footer>
                    <button type="button" className="btn btn-secondary" onClick={() => setSelectedProduct(null)}>
                      Close
                    </button>
                  </Modal.Footer>
                </Modal>
              )}
            </>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Analysis;