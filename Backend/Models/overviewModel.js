const db = require("../Config/db");
const { format } = require('date-fns');

const countTotalUsers = () => {
  return db.execute("SELECT COUNT(*) as total FROM users");
};

const countTotalContents = () => {
  return db.execute("SELECT COUNT(*) as total FROM content");
};


const countNewUsersThisMonth = () => {
  return db.execute(`
    SELECT COUNT(*) as total
    FROM users
    WHERE MONTH(created_at) = MONTH(CURRENT_DATE())
    AND YEAR(created_at) = YEAR(CURRENT_DATE())
  `);
};

const countNewUsersLastMonth = () => {
  return db.execute(`
    SELECT COUNT(*) as total
    FROM users
    WHERE MONTH(created_at) = MONTH(CURRENT_DATE() - INTERVAL 1 MONTH)
    AND YEAR(created_at) = YEAR(CURRENT_DATE() - INTERVAL 1 MONTH)
  `);
};

const countNewUploadsThisMonth = () => {
  return db.execute(`
    SELECT COUNT(*) as total
    FROM content
    WHERE MONTH(uploaded_date) = MONTH(CURRENT_DATE())
    AND YEAR(uploaded_date) = YEAR(CURRENT_DATE())
  `);
};

const countNewUploadsLastMonth = () => {
  return db.execute(`
    SELECT COUNT(*) as total
    FROM content
    WHERE MONTH(uploaded_date) = MONTH(CURRENT_DATE() - INTERVAL 1 MONTH)
    AND YEAR(uploaded_date) = YEAR(CURRENT_DATE() - INTERVAL 1 MONTH)
  `);
};

const getUserGrowthByMonth = () => {
  return db.execute(`
    SELECT 
      DATE_FORMAT(created_at, '%b %Y') as month_year, 
      DATE_FORMAT(created_at, '%b') as month,         
      YEAR(created_at) as year,                        
      MONTH(created_at) as month_num,                 
      COUNT(*) as users
    FROM users
    WHERE created_at >= DATE_SUB(NOW(), INTERVAL 12 MONTH)
    GROUP BY YEAR(created_at), MONTH(created_at)       
    ORDER BY year ASC, month_num ASC                   
  `);
};
const getRecentlyUploadedContents = async () => {
  const [rows] = await db.query(`
    SELECT 
      content_id AS id,
      title,
      categories.name AS category,
      author AS uploader,
      uploaded_date
    FROM content
    LEFT JOIN categories ON content.category_id = categories.category_id
    WHERE uploaded_date >= DATE_SUB(NOW(), INTERVAL 2 MONTH)
    ORDER BY uploaded_date DESC
    LIMIT 10
  `);

  return rows.map(row => ({
    ...row,
    uploaded_date: format(new Date(row.uploaded_date), "MMMM d, yyyy, h:mm a"),
  }));
};


module.exports = {
  countTotalUsers,
  countTotalContents,
  countNewUsersThisMonth,
  countNewUsersLastMonth,
  countNewUploadsThisMonth,
  countNewUploadsLastMonth,
  getUserGrowthByMonth,
  getRecentlyUploadedContents
};
