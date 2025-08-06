// 전역 변수
let graphData = null;
let simulation = null;
let svg = null;
let g = null;
let zoom = null;
let selectedFromNode = null;
let selectedToNode = null;
let tooltip = null;

// 색상 팔레트
const nodeColor = d3.scaleOrdinal()
    .domain(['Company', 'Event', 'Risk', 'Person'])
    .range(['#4CAF50', '#2196F3', '#FF5722', '#9C27B0']);

const edgeColor = d3.scaleOrdinal()
    .domain(['Compete', 'Cause', 'Facilitate', 'Mitigate', 'Damage', 'Transact', 'Collaborate', 'Employ', 'Linked', 'Profit'])
    .range(['#FF9800', '#9C27B0', '#00BCD4', '#4CAF50', '#F44336', '#607D8B', '#795548', '#FFC107', '#E91E63', '#4CAF50']);

// 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializeVisualization();
    setupEventListeners();
});

function initializeVisualization() {
    const container = document.getElementById('visualization');
    const width = container.clientWidth;
    const height = 600;

    // SVG 생성
    svg = d3.select('#visualization')
        .append('svg')
        .attr('width', width)
        .attr('height', height);

    // 줌 기능 설정
    zoom = d3.zoom()
        .scaleExtent([0.1, 4])
        .on('zoom', (event) => {
            g.attr('transform', event.transform);
        });

    svg.call(zoom);

    // 그룹 생성
    g = svg.append('g');
    
    // 툴팁 설정
    tooltip = d3.select('#visualization')
        .append('div')
        .attr('class', 'tooltip')
        .style('position', 'absolute')
        .style('background', 'rgba(0, 0, 0, 0.8)')
        .style('color', 'white')
        .style('padding', '8px 12px')
        .style('border-radius', '6px')
        .style('font-size', '12px')
        .style('pointer-events', 'none')
        .style('opacity', 0);
}

function setupEventListeners() {
    // 노드 타입 변경 이벤트
    document.getElementById('nodeType').addEventListener('change', function() {
        updateNodeTypeUI();
    });
    
    // 페이지 로드 시 초기 UI 설정
    updateNodeTypeUI();
}

// 노드 타입에 따른 UI 업데이트
function updateNodeTypeUI() {
    const nodeType = document.getElementById('nodeType').value;
    
    // 모든 타입별 속성 숨기기
    document.querySelectorAll('.node-type-properties').forEach(prop => {
        prop.style.display = 'none';
    });
    
    // 선택된 타입의 속성만 보이기
    const targetProperties = document.getElementById(nodeType.toLowerCase() + 'Properties');
    if (targetProperties) {
        targetProperties.style.display = 'block';
    }
}

// 탭 전환 함수
function switchTab(tabName) {
    // 탭 버튼 상태 변경
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    // 탭 콘텐츠 상태 변경
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(tabName + 'Tab').classList.add('active');
    
    // 엣지 탭일 때 노드 리스트 업데이트
    if (tabName === 'edge' && graphData) {
        updateNodeLists();
    }
}

// JSON 파일 불러오기
function loadJSONFile() {
    const fileInput = document.getElementById('jsonFile');
    const file = fileInput.files[0];
    
    if (!file) {
        showStatus('fileStatus', '파일을 선택해주세요.', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            graphData = JSON.parse(e.target.result);
            showStatus('fileStatus', '파일이 성공적으로 불러와졌습니다!', 'success');
            visualizeGraph();
            updateNodeLists();
        } catch (error) {
            showStatus('fileStatus', 'JSON 파싱 오류:', error);
            console.error('JSON 파싱 오류:', error);
        }
    };
    reader.readAsText(file);
}

// 그래프 시각화
function visualizeGraph() {
    if (!graphData || !graphData.nodes || !graphData.edges) {
        showStatus('graphStatus', '유효한 그래프 데이터가 없습니다.', 'error');
        return;
    }
    
    // 기존 시각화 제거
    g.selectAll('*').remove();
    
    // 노드 데이터 변환
    const nodes = graphData.nodes.map(d => {
        let id, name, type, value = 15;
        
        if (d.type === 'Company') {
            id = d.companyID;
            name = d.companyName;
            type = 'Company';
        } else if (d.type === 'Event') {
            id = d.eventID;
            name = d.eventName;
            type = 'Event';
        } else if (d.type === 'Risk') {
            id = d.riskID;
            name = d.riskName;
            type = 'Risk';
            value = 20;
        } else if (d.type === 'Person') {
            id = d.personID;
            name = d.personName;
            type = 'Person';
            value = 12;
        }
        
        return {
            ...d,
            id: id,
            name: name,
            type: type,
            value: value
        };
    });
    
    // 엣지 데이터 변환
    const edges = graphData.edges.map((d, index) => ({
        source: d.from,
        target: d.to,
        edgeType: d.edgeType,
        properties: d.properties,
        index: index
    }));
    
    // 시뮬레이션 설정
    simulation = d3.forceSimulation(nodes)
        .force('link', d3.forceLink(edges).id(d => d.id).distance(180))
        .force('charge', d3.forceManyBody().strength(-200))
        .force('center', d3.forceCenter(svg.node().clientWidth / 2, svg.node().clientHeight / 2))
        .force('collision', d3.forceCollide().radius(50));
    
    // 엣지 그리기
    const edge = g.append('g')
        .selectAll('path')
        .data(edges)
        .enter().append('path')
        .attr('class', d => `link edge-${d.edgeType.toLowerCase()}`)
        .style('stroke-width', 2)
        .style('stroke-opacity', 0.7)
        .style('fill', 'none')
        .style('stroke', d => edgeColor(d.edgeType))
        .style('cursor', 'pointer');
    
    // 노드 그리기
    const node = g.append('g')
        .selectAll('circle')
        .data(nodes)
        .enter().append('circle')
        .attr('class', d => `node node-type-${d.type.toLowerCase()}`)
        .attr('r', d => (Math.sqrt(d.value) * 2 + 8) * 1.5)
        .style('fill', d => nodeColor(d.type))
        .style('stroke', '#fff')
        .style('stroke-width', 3)
        .style('cursor', 'pointer');
    
    // 노드 라벨
    const label = g.append('g')
        .selectAll('text')
        .data(nodes)
        .enter().append('text')
        .attr('class', 'node-label')
        .attr('dy', '.35em')
        .style('fill', '#333')
        .style('font-size', '11px')
        .style('font-weight', 'bold')
        .style('pointer-events', 'none')
        .text(d => d.name);
    
    // 노드 클릭 이벤트
    node.on('click', function(event, d) {
        showNodeProperties(d);
    });
    
    // 엣지 클릭 이벤트
    edge.on('click', function(event, d) {
        showEdgeProperties(d);
    });
    
    // 툴팁 이벤트
    node.on('mouseover', function(event, d) {
        tooltip.transition()
            .duration(200)
            .style('opacity', .9);
        
        tooltip.html(`
            <strong>${d.name}</strong><br/>
            타입: ${d.type}<br/>
            ID: ${d.id}
        `)
            .style('left', (event.pageX + 10) + 'px')
            .style('top', (event.pageY - 28) + 'px');
    })
    .on('mouseout', function() {
        tooltip.transition()
            .duration(500)
            .style('opacity', 0);
    });
    
    edge.on('mouseover', function(event, d) {
        tooltip.transition()
            .duration(200)
            .style('opacity', .9);
        
        tooltip.html(`
            <strong>${d.edgeType}</strong><br/>
            ${d.source.id} → ${d.target.id}
        `)
            .style('left', (event.pageX + 10) + 'px')
            .style('top', (event.pageY - 28) + 'px');
    })
    .on('mouseout', function() {
        tooltip.transition()
            .duration(500)
            .style('opacity', 0);
    });
    
    // 시뮬레이션 업데이트
    simulation.on('tick', () => {
        edge.attr('d', d => {
            const dx = d.target.x - d.source.x;
            const dy = d.target.y - d.source.y;
            const dr = Math.sqrt(dx * dx + dy * dy);
            
            const sourceRadius = (Math.sqrt(d.source.value) * 2 + 8) * 1.5;
            const targetRadius = (Math.sqrt(d.target.value) * 2 + 8) * 1.5;
            
            const sourceX = d.source.x + (dx / dr) * sourceRadius;
            const sourceY = d.source.y + (dy / dr) * sourceRadius;
            const targetX = d.target.x - (dx / dr) * targetRadius;
            const targetY = d.target.y - (dy / dr) * targetRadius;
            
            return `M${sourceX},${sourceY} L${targetX},${targetY}`;
        });
        
        node
            .attr('cx', d => d.x)
            .attr('cy', d => d.y);
        
        label
            .attr('x', d => d.x)
            .attr('y', d => d.y);
    });
    
    showStatus('graphStatus', `그래프가 로드되었습니다. 노드: ${nodes.length}개, 엣지: ${edges.length}개`, 'success');
}

// 빈 값 처리 및 날짜 형식 정규화 함수
function normalizeValue(value) {
    if (value === null || value === undefined || value === '') {
        return '정보 없음';
    }
    return value;
}

// 날짜 형식 정규화 함수
function normalizeDate(dateStr) {
    if (!dateStr || dateStr === '') {
        return '정보 없음';
    }
    
    // ISO 형식 (2020-06-01T00:00:00)을 일반 형식으로 변환
    if (dateStr.includes('T')) {
        return dateStr.split('T')[0];
    }
    
    return dateStr;
}

// 노드 속성 표시 함수
function showNodeProperties(node) {
    const panel = document.getElementById('propertiesPanel');
    const content = document.getElementById('panelContent');
    
    let html = `<h4>${node.name}</h4>`;
    html += `<div class="property-item"><div class="property-label">타입</div><div class="property-value">${node.type}</div></div>`;
    
    if (node.type === 'Company') {
        html += `
            <div class="property-item">
                <div class="property-label">회사 ID</div>
                <div class="property-value">${node.companyID}</div>
            </div>
            <div class="property-item">
                <div class="property-label">산업</div>
                <div class="property-value">${normalizeValue(node.companyIndustry)}</div>
            </div>
            <div class="property-item">
                <div class="property-label">위치</div>
                <div class="property-value">${normalizeValue(node.companyLocation)}</div>
            </div>
        `;
        if (node.companyDescription) {
            html += `
                <div class="property-item">
                    <div class="property-label">설명</div>
                    <div class="property-value">${node.companyDescription}</div>
                </div>
            `;
        }
    } else if (node.type === 'Event') {
        html += `
            <div class="property-item">
                <div class="property-label">이벤트 ID</div>
                <div class="property-value">${node.eventID}</div>
            </div>
            <div class="property-item">
                <div class="property-label">이벤트 타입</div>
                <div class="property-value">${normalizeValue(node.eventType)}</div>
            </div>
            <div class="property-item">
                <div class="property-label">상태</div>
                <div class="property-value">${normalizeValue(node.eventStatus)}</div>
            </div>
            <div class="property-item">
                <div class="property-label">시작일</div>
                <div class="property-value">${normalizeDate(node.eventStartdate)}</div>
            </div>
            <div class="property-item">
                <div class="property-label">종료일</div>
                <div class="property-value">${normalizeDate(node.eventEnddate)}</div>
            </div>
            <div class="property-item">
                <div class="property-label">위치</div>
                <div class="property-value">${normalizeValue(node.eventLocation)}</div>
            </div>
        `;
        if (node.eventDescription) {
            html += `
                <div class="property-item">
                    <div class="property-label">설명</div>
                    <div class="property-value">${node.eventDescription}</div>
                </div>
            `;
        }
    } else if (node.type === 'Risk') {
        html += `
            <div class="property-item">
                <div class="property-label">리스크 ID</div>
                <div class="property-value">${node.riskID}</div>
            </div>
            <div class="property-item">
                <div class="property-label">카테고리</div>
                <div class="property-value">${normalizeValue(node.riskCategory)}</div>
            </div>
            <div class="property-item">
                <div class="property-label">상태</div>
                <div class="property-value">${normalizeValue(node.riskStatus)}</div>
            </div>
            <div class="property-item">
                <div class="property-label">리스크 레벨</div>
                <div class="property-value">${normalizeValue(node.riskLevel)}/5</div>
            </div>
            <div class="property-item">
                <div class="property-label">발생 가능성</div>
                <div class="property-value">${normalizeValue(node.riskLikelihood)}/5</div>
            </div>
            <div class="property-item">
                <div class="property-label">관련자</div>
                <div class="property-value">${normalizeValue(node.riskStakeholder)}</div>
            </div>
            <div class="property-item">
                <div class="property-label">평가일</div>
                <div class="property-value">${normalizeDate(node.riskAssessmentDate)}</div>
            </div>
        `;
        if (node.riskDescription) {
            html += `
                <div class="property-item">
                    <div class="property-label">설명</div>
                    <div class="property-value">${node.riskDescription}</div>
                </div>
            `;
        }
    } else if (node.type === 'Person') {
        html += `
            <div class="property-item">
                <div class="property-label">Person ID</div>
                <div class="property-value">${node.personID}</div>
            </div>
            <div class="property-item">
                <div class="property-label">역할</div>
                <div class="property-value">${normalizeValue(node.personRole)}</div>
            </div>
            <div class="property-item">
                <div class="property-label">연락처</div>
                <div class="property-value">${normalizeValue(node.personContact)}</div>
            </div>
            <div class="property-item">
                <div class="property-label">타입</div>
                <div class="property-value">${normalizeValue(node.personType)}</div>
            </div>
        `;
        if (node.personDescription) {
            html += `
                <div class="property-item">
                    <div class="property-label">설명</div>
                    <div class="property-value">${node.personDescription}</div>
                </div>
            `;
        }
    }
    
    content.innerHTML = html;
    panel.style.display = 'block';
}

// 엣지 속성 표시 함수
function showEdgeProperties(edge) {
    const panel = document.getElementById('propertiesPanel');
    const content = document.getElementById('panelContent');
    
    let html = `<h4>${edge.edgeType} Edge</h4>`;
    html += `<div class="property-item"><div class="property-label">Edge 타입</div><div class="property-value">${edge.edgeType}</div></div>`;
    html += `<div class="property-item"><div class="property-label">시작 노드</div><div class="property-value">${edge.source.id}</div></div>`;
    html += `<div class="property-item"><div class="property-label">도착 노드</div><div class="property-value">${edge.target.id}</div></div>`;
    
    // 엣지 타입별 속성 표시
    if (edge.properties) {
        Object.keys(edge.properties).forEach(key => {
            const value = edge.properties[key];
            if (value !== null && value !== undefined) {
                html += `
                    <div class="property-item">
                        <div class="property-label">${key}</div>
                        <div class="property-value">${value}</div>
                    </div>
                `;
            }
        });
    }
    
    content.innerHTML = html;
    panel.style.display = 'block';
}

// 속성 패널 닫기 함수
function closePropertiesPanel() {
    const propertiesPanel = document.getElementById('propertiesPanel');
    propertiesPanel.style.display = 'none';
}

// 노드 리스트 업데이트
function updateNodeLists() {
    if (!graphData || !graphData.nodes) return;
    
    const fromNodeList = document.getElementById('fromNodeList');
    const toNodeList = document.getElementById('toNodeList');
    
    fromNodeList.innerHTML = '';
    toNodeList.innerHTML = '';
    
    graphData.nodes.forEach(node => {
        let nodeName = '';
        if (node.type === 'Company') nodeName = node.companyName;
        else if (node.type === 'Event') nodeName = node.eventName;
        else if (node.type === 'Risk') nodeName = node.riskName;
        else if (node.type === 'Person') nodeName = node.personName;
        
        const fromItem = document.createElement('div');
        fromItem.className = 'node-item';
        fromItem.textContent = `${nodeName} (${node.type})`;
        fromItem.onclick = () => selectFromNode(node.id, fromItem);
        
        const toItem = document.createElement('div');
        toItem.className = 'node-item';
        toItem.textContent = `${nodeName} (${node.type})`;
        toItem.onclick = () => selectToNode(node.id, toItem);
        
        fromNodeList.appendChild(fromItem);
        toNodeList.appendChild(toItem);
    });
}

// 시작 노드 선택
function selectFromNode(nodeId, element) {
    selectedFromNode = nodeId;
    document.querySelectorAll('#fromNodeList .node-item').forEach(item => item.classList.remove('selected'));
    element.classList.add('selected');
}

// 도착 노드 선택
function selectToNode(nodeId, element) {
    selectedToNode = nodeId;
    document.querySelectorAll('#toNodeList .node-item').forEach(item => item.classList.remove('selected'));
    element.classList.add('selected');
}

// 노드 속성 추가
function addNodeProperty() {
    const propertyList = document.getElementById('nodeProperties');
    const propertyItem = document.createElement('div');
    propertyItem.className = 'property-item';
    propertyItem.innerHTML = `
        <input type="text" placeholder="속성명" class="property-key">
        <input type="text" placeholder="속성값" class="property-value">
        <button onclick="removeProperty(this)">삭제</button>
    `;
    propertyList.appendChild(propertyItem);
}

// 엣지 속성 추가
function addEdgeProperty() {
    const propertyList = document.getElementById('edgeProperties');
    const propertyItem = document.createElement('div');
    propertyItem.className = 'property-item';
    propertyItem.innerHTML = `
        <input type="text" placeholder="속성명" class="property-key">
        <input type="text" placeholder="속성값" class="property-value">
        <button onclick="removeProperty(this)">삭제</button>
    `;
    propertyList.appendChild(propertyItem);
}

// 속성 삭제
function removeProperty(button) {
    button.parentElement.remove();
}

// 노드 추가
function addNode() {
    if (!graphData) {
        showStatus('graphStatus', '먼저 JSON 파일을 불러와주세요.', 'error');
        return;
    }
    
    const nodeType = document.getElementById('nodeType').value;
    const nodeID = document.getElementById('nodeID').value;
    const nodeName = document.getElementById('nodeName').value;
    const nodeDescription = document.getElementById('nodeDescription').value;
    
    if (!nodeID || !nodeName) {
        showStatus('graphStatus', 'ID와 이름을 입력해주세요.', 'error');
        return;
    }
    
    // 중복 ID 체크
    const existingNode = graphData.nodes.find(node => {
        if (node.type === 'Company' && node.companyID === nodeID) return true;
        if (node.type === 'Event' && node.eventID === nodeID) return true;
        if (node.type === 'Risk' && node.riskID === nodeID) return true;
        if (node.type === 'Person' && node.personID === nodeID) return true;
        return false;
    });
    
    if (existingNode) {
        showStatus('graphStatus', '이미 존재하는 ID입니다.', 'error');
        return;
    }
    
    // 속성 수집
    const properties = {};
    document.querySelectorAll('#nodeProperties .property-item').forEach(item => {
        const key = item.querySelector('.property-key').value;
        const value = item.querySelector('.property-value').value;
        if (key && value) {
            properties[key] = value;
        }
    });
    
    // 노드 생성
    const newNode = {
        type: nodeType,
        ...properties
    };
    
    // 타입별 필수 필드 추가
    if (nodeType === 'Company') {
        newNode.companyID = nodeID;
        newNode.companyName = nodeName;
        if (nodeDescription) newNode.companyDescription = nodeDescription;
        if (document.getElementById('companyIndustry').value) newNode.companyIndustry = document.getElementById('companyIndustry').value;
        if (document.getElementById('companyLocation').value) newNode.companyLocation = document.getElementById('companyLocation').value;
    } else if (nodeType === 'Event') {
        newNode.eventID = nodeID;
        newNode.eventName = nodeName;
        if (nodeDescription) newNode.eventDescription = nodeDescription;
        if (document.getElementById('eventType').value) newNode.eventType = document.getElementById('eventType').value;
        if (document.getElementById('eventStatus').value) newNode.eventStatus = document.getElementById('eventStatus').value;
        if (document.getElementById('eventStartdate').value) newNode.eventStartdate = document.getElementById('eventStartdate').value;
        if (document.getElementById('eventEnddate').value) newNode.eventEnddate = document.getElementById('eventEnddate').value;
        if (document.getElementById('eventLocation').value) newNode.eventLocation = document.getElementById('eventLocation').value;
    } else if (nodeType === 'Risk') {
        newNode.riskID = nodeID;
        newNode.riskName = nodeName;
        if (nodeDescription) newNode.riskDescription = nodeDescription;
        if (document.getElementById('riskCategory').value) newNode.riskCategory = document.getElementById('riskCategory').value;
        if (document.getElementById('riskStatus').value) newNode.riskStatus = document.getElementById('riskStatus').value;
        if (document.getElementById('riskLevel').value) newNode.riskLevel = parseInt(document.getElementById('riskLevel').value);
        if (document.getElementById('riskLikelihood').value) newNode.riskLikelihood = parseInt(document.getElementById('riskLikelihood').value);
        if (document.getElementById('riskStakeholder').value) newNode.riskStakeholder = document.getElementById('riskStakeholder').value;
        if (document.getElementById('riskAssessmentDate').value) newNode.riskAssessmentDate = document.getElementById('riskAssessmentDate').value;
    } else if (nodeType === 'Person') {
        newNode.personID = nodeID;
        newNode.personName = nodeName;
        if (nodeDescription) newNode.personDescription = nodeDescription;
        if (document.getElementById('personRole').value) newNode.personRole = document.getElementById('personRole').value;
        if (document.getElementById('personContact').value) newNode.personContact = document.getElementById('personContact').value;
        if (document.getElementById('personType').value) newNode.personType = document.getElementById('personType').value;
    }
    
    graphData.nodes.push(newNode);
    
    // 폼 초기화
    clearNodeForm();
    
    // 그래프 업데이트
    visualizeGraph();
    updateNodeLists();
    
    showStatus('graphStatus', '노드가 성공적으로 추가되었습니다!', 'success');
}

// 엣지 추가
function addEdge() {
    if (!graphData) {
        showStatus('graphStatus', '먼저 JSON 파일을 불러와주세요.', 'error');
        return;
    }
    
    if (!selectedFromNode || !selectedToNode) {
        showStatus('graphStatus', '시작 노드와 도착 노드를 선택해주세요.', 'error');
        return;
    }
    
    if (selectedFromNode === selectedToNode) {
        showStatus('graphStatus', '시작 노드와 도착 노드는 달라야 합니다.', 'error');
        return;
    }
    
    const edgeType = document.getElementById('edgeType').value;
    
    // 속성 수집
    const properties = {};
    document.querySelectorAll('#edgeProperties .property-item').forEach(item => {
        const key = item.querySelector('.property-key').value;
        const value = item.querySelector('.property-value').value;
        if (key && value) {
            properties[key] = value;
        }
    });
    
    // 엣지 생성
    const newEdge = {
        from: selectedFromNode,
        to: selectedToNode,
        edgeType: edgeType,
        properties: properties
    };
    
    graphData.edges.push(newEdge);
    
    // 폼 초기화
    clearEdgeForm();
    
    // 그래프 업데이트
    visualizeGraph();
    
    showStatus('graphStatus', '엣지가 성공적으로 추가되었습니다!', 'success');
}

// 노드 폼 초기화
function clearNodeForm() {
    document.getElementById('nodeID').value = '';
    document.getElementById('nodeName').value = '';
    document.getElementById('nodeDescription').value = '';
    document.getElementById('nodeProperties').innerHTML = '';
    
    // 타입별 필드 초기화
    document.getElementById('companyIndustry').value = '';
    document.getElementById('companyLocation').value = '';
    document.getElementById('eventType').value = '';
    document.getElementById('eventStatus').value = 'Concluded';
    document.getElementById('eventStartdate').value = '';
    document.getElementById('eventEnddate').value = '';
    document.getElementById('eventLocation').value = '';
    document.getElementById('riskCategory').value = 'Strategic';
    document.getElementById('riskStatus').value = 'Identified';
    document.getElementById('riskLevel').value = '3';
    document.getElementById('riskLikelihood').value = '3';
    document.getElementById('riskStakeholder').value = '';
    document.getElementById('riskAssessmentDate').value = '';
    document.getElementById('personRole').value = '';
    document.getElementById('personContact').value = '';
    document.getElementById('personType').value = 'Internal';
}

// 엣지 폼 초기화
function clearEdgeForm() {
    selectedFromNode = null;
    selectedToNode = null;
    document.querySelectorAll('#fromNodeList .node-item').forEach(item => item.classList.remove('selected'));
    document.querySelectorAll('#toNodeList .node-item').forEach(item => item.classList.remove('selected'));
    document.getElementById('edgeProperties').innerHTML = '';
}

// JSON 다운로드
function downloadJSON() {
    if (!graphData) {
        showStatus('downloadStatus', '다운로드할 데이터가 없습니다.', 'error');
        return;
    }
    
    const dataStr = JSON.stringify(graphData, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = 'graph-data.json';
    link.click();
    
    showStatus('downloadStatus', 'JSON 파일이 다운로드되었습니다!', 'success');
}

// 상태 메시지 표시
function showStatus(elementId, message, type) {
    const element = document.getElementById(elementId);
    element.textContent = message;
    element.className = `status ${type}`;
    
    setTimeout(() => {
        element.textContent = '';
        element.className = 'status';
    }, 3000);
} 