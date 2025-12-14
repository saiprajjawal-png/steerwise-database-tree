/**
 * Mock data generator for testing the hierarchical tree component
 * Generates realistic database table structures with nested relationships
 */

const domains = ['steerwise.com', 'techworld.com', 'innovatech.com', 'techguru.com', 'nextgeninnovations.com'];
const firstNames = ['john', 'alexdra', 'sophia', 'nova', 'charlie', 'ava', 'noah', 'olivia', 'patrick', 'emma'];
const lastNames = ['doe', 'smith', 'wilson', 'davis', 'martin', 'brown', 'jones', 'moore', 'martinez', 'taylor'];

function generateEmail(firstName, lastName, domain) {
  return `${firstName}.${lastName}@${domain}`;
}

function generateRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatNumber(num) {
  return num.toLocaleString();
}

/**
 * Generate a hierarchical tree node
 */
export function generateTreeNode(id, level = 0, parentPath = '', maxLevel = 4, parentType = '') {
  const nodeId = `${parentPath}${parentPath ? '/' : ''}${id}`;
  const hasChildren = level < maxLevel && Math.random() > 0.3;
  
  let name = '';
  let type = '';
  let childrenCount = 0;

  if (level === 0) {
    type = 'User';
    name = 'User';
    childrenCount = hasChildren ? generateRandomNumber(8000, 9000) : 0;
  } else if (level === 1) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const domain = domains[Math.floor(Math.random() * domains.length)];
    type = 'User';
    name = generateEmail(firstName, lastName, domain);
    childrenCount = hasChildren ? generateRandomNumber(5, 15) : 0;
  } else if (level === 2) {
    const fieldTypes = ['Data Fields', 'Organization', 'Business Domain', 'Position', 'Partner Organization', 'Location'];
    type = fieldTypes[Math.floor(Math.random() * fieldTypes.length)];
    if (type === 'Organization') {
      name = domains[Math.floor(Math.random() * domains.length)];
    } else {
      name = type;
    }
    childrenCount = hasChildren ? generateRandomNumber(5, 10) : 0;
  } else if (level === 3) {
    if (parentType === 'Organization') {
      type = 'Data Fields';
      name = 'Data Fields';
    } else {
      type = 'Organization';
      name = domains[Math.floor(Math.random() * domains.length)];
    }
    childrenCount = hasChildren ? generateRandomNumber(3, 8) : 0;
  } else {
    type = 'Data Fields';
    name = `Field ${id}`;
    childrenCount = hasChildren ? generateRandomNumber(2, 5) : 0;
  }

  const node = {
    id: nodeId,
    name,
    type,
    level,
    path: nodeId,
    childrenCount,
    totalSize: generateRandomNumber(1000000, 2000000000),
    hasChildren,
    children: [],
    // Add details panel data
    standardizedName: level > 2 ? `Standardized ${name}` : undefined,
    machineName: level > 2 ? `${name.toLowerCase().replace(/\s+/g, '_')}_id` : undefined,
    dataType: level > 2 ? 'Number Special String' : undefined,
    statisticalType: level > 2 ? 'Categorical' : undefined,
    isArray: level > 2 ? false : undefined,
    objectIdType: level > 2 ? 'Object Real ID' : undefined,
    referenceIdType: level > 2 ? 'Not A Reference Identifier' : undefined,
    refURID: level > 2 ? 'Not Applicable' : undefined,
    uniquenessType: level > 2 ? 'Unique' : undefined,
    isHashConstituent: level > 2 ? true : undefined,
    sensitiveType: level > 2 ? 'Not A Sensitive Information' : undefined,
    securityClassification: level > 2 ? 'Public' : undefined,
    privacyRegulation: level > 2 ? 'Not Applicable' : undefined,
  };

  // Generate children if needed (but limit initial generation for performance)
  if (hasChildren && level < maxLevel) {
    // Only generate first 10 children initially (initial data hint)
    const childCount = Math.min(10, childrenCount);
    for (let i = 0; i < childCount; i++) {
      node.children.push(generateTreeNode(i + 1, level + 1, nodeId, maxLevel, type));
    }
  }

  return node;
}

/**
 * Generate initial dataset matching the User Profiles structure
 */
export function generateInitialData() {
  const rootNode = {
    id: 'root',
    name: 'User Profiles',
    type: 'Root',
    level: -1,
    path: '',
    childrenCount: 8857,
    totalSize: 1857573355, // ~1.730 GB in bytes (1,857,573,355 bytes)
    hasChildren: true,
    children: [],
    description: 'Standardizes and defines terminology related to hydrocarbon well domain.',
  };

  // Create the main "User" node as first child
  const userNode = {
    id: 'root/User',
    name: 'User',
    type: 'User',
    level: 0,
    path: 'root/User',
    childrenCount: 8857,
    totalSize: 1857573355,
    hasChildren: true,
    children: [],
  };

  // Generate initial 10 user children (initial data hint) - matching screenshot
  for (let i = 0; i < 10; i++) {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[i % lastNames.length];
    const domain = domains[i % domains.length];
    const email = generateEmail(firstName, lastName, domain);
    const userChild = {
      id: `root/User/${email}`,
      name: email,
      type: 'User',
      level: 1,
      path: `root/User/${email}`,
      childrenCount: generateRandomNumber(5, 15),
      totalSize: generateRandomNumber(1000000, 50000000),
      hasChildren: true,
      children: [],
    };
    
    // Generate children for this user - must include Business Domain and Organization as separate children
    // Add Business Domain as direct child of User
    const businessDomainChild = {
      id: `root/User/${email}/Business Domain`,
      name: 'Business Domain',
      type: 'Business Domain',
      level: 2,
      path: `root/User/${email}/Business Domain`,
      childrenCount: generateRandomNumber(3, 8),
      totalSize: generateRandomNumber(500000, 10000000),
      hasChildren: true,
      children: [],
    };
    
    // Generate Business Domain children (e.g., different business domains)
    for (let k = 0; k < Math.min(3, businessDomainChild.childrenCount); k++) {
      const businessDomainName = `Business Domain ${k + 1}`;
      businessDomainChild.children.push({
        id: `root/User/${email}/Business Domain/${businessDomainName}`,
        name: businessDomainName,
        type: 'Business Domain',
        level: 3,
        path: `root/User/${email}/Business Domain/${businessDomainName}`,
        childrenCount: generateRandomNumber(2, 5),
        totalSize: generateRandomNumber(200000, 5000000),
        hasChildren: true,
        children: [],
      });
    }
    
    userChild.children.push(businessDomainChild);
    
    // Add Organization as direct child of User (separate from Business Domain)
    const orgChild = {
      id: `root/User/${email}/Organization`,
      name: 'Organization',
      type: 'Organization',
      level: 2,
      path: `root/User/${email}/Organization`,
      childrenCount: generateRandomNumber(3, 8),
      totalSize: generateRandomNumber(500000, 10000000),
      hasChildren: true,
      children: [],
    };
    
    // Generate organization domain children
    for (let k = 0; k < Math.min(5, orgChild.childrenCount); k++) {
      const orgDomain = domains[k % domains.length];
      const orgDomainChild = {
        id: `root/User/${email}/Organization/${orgDomain}`,
        name: orgDomain,
        type: 'Organization',
        level: 3,
        path: `root/User/${email}/Organization/${orgDomain}`,
        childrenCount: generateRandomNumber(2, 5),
        totalSize: generateRandomNumber(200000, 5000000),
        hasChildren: true,
        children: [],
      };
      
      // Add Data Fields as child of organization domain
      const dataFieldsChild = {
        id: `root/User/${email}/Organization/${orgDomain}/Data Fields`,
        name: 'Data Fields',
        type: 'Data Fields',
        level: 4,
        path: `root/User/${email}/Organization/${orgDomain}/Data Fields`,
        childrenCount: generateRandomNumber(2, 5),
        totalSize: generateRandomNumber(100000, 2000000),
        hasChildren: false,
        children: [],
      };
      
      // Add metadata to organization domain child
      orgDomainChild.standardizedName = `Standardized ${orgDomain}`;
      orgDomainChild.machineName = `${orgDomain.toLowerCase().replace(/\./g, '_')}_id`;
      orgDomainChild.dataType = 'Number Special String';
      orgDomainChild.statisticalType = 'Categorical';
      orgDomainChild.isArray = false;
      orgDomainChild.objectIdType = 'Object Real ID';
      orgDomainChild.referenceIdType = 'Not A Reference Identifier';
      orgDomainChild.refURID = 'Not Applicable';
      orgDomainChild.uniquenessType = 'Unique';
      orgDomainChild.isHashConstituent = true;
      orgDomainChild.sensitiveType = 'Not A Sensitive Information';
      orgDomainChild.securityClassification = 'Public';
      orgDomainChild.privacyRegulation = 'Not Applicable';
      
      orgDomainChild.children.push(dataFieldsChild);
      orgChild.children.push(orgDomainChild);
    }
    
    userChild.children.push(orgChild);
    
    // Add other Data Fields (Position, Partner Organization, Location)
    const otherFieldTypes = ['Position', 'Partner Organization', 'Location'];
    for (let j = 0; j < Math.min(otherFieldTypes.length, userChild.childrenCount - 2); j++) {
      const fieldType = otherFieldTypes[j];
      userChild.children.push({
        id: `root/User/${email}/${fieldType}`,
        name: fieldType,
        type: 'Data Fields',
        level: 2,
        path: `root/User/${email}/${fieldType}`,
        childrenCount: generateRandomNumber(3, 8),
        totalSize: generateRandomNumber(500000, 10000000),
        hasChildren: true,
        children: [],
      });
    }
    
    userNode.children.push(userChild);
  }

  rootNode.children.push(userNode);

  // Add other top-level nodes
  const businessDomainNode = {
    id: 'root/Business Domain',
    name: 'Business Domain',
    type: 'Business Domain',
    level: 0,
    path: 'root/Business Domain',
    childrenCount: 8857,
    totalSize: 1857573355,
    hasChildren: true,
    children: [],
  };

  // Add Organization as child of Business Domain
  const orgNode = {
    id: 'root/Business Domain/Organization',
    name: 'Organization',
    type: 'Organization',
    level: 1,
    path: 'root/Business Domain/Organization',
    childrenCount: 8857,
    totalSize: 1857573355,
    hasChildren: true,
    children: [],
  };

  // Generate initial organization children
  for (let i = 0; i < 10; i++) {
    const domain = domains[i % domains.length];
    orgNode.children.push({
      id: `root/Business Domain/Organization/${domain}`,
      name: domain,
      type: 'Organization',
      level: 2,
      path: `root/Business Domain/Organization/${domain}`,
      childrenCount: generateRandomNumber(3, 8),
      totalSize: generateRandomNumber(500000, 20000000),
      hasChildren: true,
      children: [],
    });
  }

  businessDomainNode.children.push(orgNode);
  rootNode.children.push(businessDomainNode);

  // Add Position, Partner Organization, Location nodes
  ['Position', 'Partner Organization', 'Location'].forEach((nodeName) => {
    rootNode.children.push({
      id: `root/${nodeName}`,
      name: nodeName,
      type: nodeName,
      level: 0,
      path: `root/${nodeName}`,
      childrenCount: 8857,
      totalSize: 1857573355,
      hasChildren: true,
      children: [],
    });
  });

  return rootNode;
}

/**
 * Load more children for a node (simulates async loading)
 */
export async function loadNodeChildren(nodeId, startIndex, count) {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 100));

  const children = [];
  const level = nodeId.split('/').length - 1;

  for (let i = 0; i < count; i++) {
    children.push(generateTreeNode(startIndex + i, level, nodeId, 4));
  }

  return children;
}

