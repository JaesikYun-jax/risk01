// 전역 변수
let simulation;
let svg;
let g;
let zoom;
let tooltip;
let currentData = null; // 현재 데이터 저장
let filteredNodes = []; // 필터링된 노드
let filteredEdges = []; // 필터링된 엣지

// 샘플 데이터
const sampleData = {
    nodes: [
        {
            "type": "Company",
            "companyID": "KADDI_001",
            "companyName": "사단법인 한국금형산업진흥회",
            "companyIndustry": "산업 진흥",
            "companyLocation": "광주광역시 광산구 평동산단로143번길 52 (월전동)"
        },
        {
            "type": "Company",
            "companyID": "KOTRA_001",
            "companyName": "KOTRA",
            "companyIndustry": "무역 진흥",
            "companyLocation": "대한민국"
        },
        {
            "type": "Company",
            "companyID": "CAAM_001",
            "companyName": "중국자동차산업협회",
            "companyIndustry": "자동차",
            "companyLocation": "중국"
        },
        {
            "type": "Company",
            "companyID": "TESLA_001",
            "companyName": "테슬라",
            "companyIndustry": "자동차 제조",
            "companyLocation": "미국"
        },
        {
            "type": "Company",
            "companyID": "NIO_001",
            "companyName": "니오",
            "companyIndustry": "자동차 제조",
            "companyLocation": "중국"
        },
        {
            "type": "Company",
            "companyID": "XPENG_001",
            "companyName": "샤오펑모터스",
            "companyIndustry": "자동차 제조",
            "companyLocation": "중국"
        },
        {
            "type": "Company",
            "companyID": "BYD_001",
            "companyName": "비야디",
            "companyIndustry": "자동차 및 배터리 제조",
            "companyLocation": "중국"
        },
        {
            "type": "Company",
            "companyID": "GOV_CN_001",
            "companyName": "중국 국무원",
            "companyIndustry": "정부 기관",
            "companyLocation": "중국"
        },
        {
            "type": "Company",
            "companyID": "GOV_CN_002",
            "companyName": "중국 재정부",
            "companyIndustry": "정부 기관",
            "companyLocation": "중국"
        },
        {
            "type": "Company",
            "companyID": "GOV_CN_003",
            "companyName": "중국 공업정보화부",
            "companyIndustry": "정부 기관",
            "companyLocation": "중국"
        },
        {
            "type": "Company",
            "companyID": "KR_Auto_001",
            "companyName": "한국 자동차 기업",
            "companyIndustry": "자동차 제조",
            "companyLocation": "대한민국"
        },
        {
            "type": "Event",
            "eventID": "EVT_001",
            "eventName": "신에너지차 산업 발전 계획안(2021~2035년) 통과",
            "eventType": "정책 발표",
            "eventStatus": "Concluded",
            "eventStartdate": "2020-10-09",
            "eventEnddate": null,
            "eventLocation": "중국",
            "eventDescription": "중국 국무원이 신에너지차 산업의 시장주도형 성장을 촉진하고, 2025년까지 신차 판매 중 신에너지차 비중을 25%까지 끌어올리는 목표를 포함한 계획안을 통과시킴."
        },
        {
            "type": "Event",
            "eventID": "EVT_002",
            "eventName": "신에너지차 보조금 지급 2022년까지 연장",
            "eventType": "정책 발표",
            "eventStatus": "Concluded",
            "eventStartdate": "2020-04-23",
            "eventEnddate": null,
            "eventLocation": "중국",
            "eventDescription": "중국 재정부, 공업정보화부 등이 기존에 2020년 종료 예정이던 신에너지차 보조금 지급을 2022년까지 연장하는 방안을 발표함. 보조금 규모는 매년 단계적으로 삭감됨."
        },
        {
            "type": "Event",
            "eventID": "EVT_003",
            "eventName": "코로나19로 인한 상반기 신에너지차 판매량 감소",
            "eventType": "시장 동향",
            "eventStatus": "Concluded",
            "eventStartdate": "2020-01-01",
            "eventEnddate": "2020-06-30",
            "eventLocation": "중국",
            "eventDescription": "2020년 상반기 중국 신에너지차 판매량이 코로나19 영향으로 전년 동기 대비 36.5% 감소한 39만 7000대에 그침."
        },
        {
            "type": "Event",
            "eventID": "EVT_004",
            "eventName": "하반기 신에너지차 시장 회복세",
            "eventType": "시장 동향",
            "eventStatus": "Ongoing",
            "eventStartdate": "2020-07-01",
            "eventEnddate": null,
            "eventLocation": "중국",
            "eventDescription": "2020년 3분기 신에너지차 판매량이 동기 대비 40.8% 증가하는 등 하반기 들어 시장이 회복세를 보임."
        },
        {
            "type": "Risk",
            "riskID": "RSK_001",
            "riskName": "중국 신에너지차 시장 경쟁 심화",
            "riskCategory": "Strategic",
            "riskStatus": "Identified",
            "riskLevel": 4,
            "riskLikelihood": 5,
            "riskStakeholder": "한국 자동차 기업",
            "riskAssessmentDate": "2020-11-17",
            "riskDescription": "중국 정부의 신에너지차 육성 정책과 테슬라를 비롯한 현지 업체들의 공세로 중국 시장 내 경쟁이 심화되고 있으며, 이는 한국 자동차 기업의 중국 시장 진출에 위협 요인이 됨."
        },
        {
            "type": "Risk",
            "riskID": "RSK_002",
            "riskName": "구매 보조금 축소로 인한 판매량 변동성",
            "riskCategory": "Financial",
            "riskStatus": "Mitigating",
            "riskLevel": 3,
            "riskLikelihood": 4,
            "riskStakeholder": "신에너지차 제조사 전체",
            "riskAssessmentDate": "2020-11-17",
            "riskDescription": "2019년 구매 보조금 축소로 신에너지차 판매량이 주춤했으나, 2022년까지 보조금 지급이 연장되어 단기적 리스크는 완화됨. 그러나 단계적 삭감으로 인한 미래 판매량 변동 가능성이 존재함."
        }
    ],
    edges: [
        {
            "from": "TESLA_001",
            "to": "NIO_001",
            "edgeType": "Compete",
            "properties": {
                "competeID": "COMP_001",
                "competeLevel": "상",
                "competeDescription": "중국 신에너지차 시장에서 판매량과 기술 리더십을 두고 경쟁. 니오는 배터리 스와프 모델로 테슬라와 차별화를 시도함."
            }
        },
        {
            "from": "TESLA_001",
            "to": "XPENG_001",
            "edgeType": "Compete",
            "properties": {
                "competeID": "COMP_002",
                "competeLevel": "상",
                "competeDescription": "중국 신에너지차 시장에서 경쟁. 샤오펑모터스는 긴 주행거리를 장점으로 테슬라와 경쟁함."
            }
        },
        {
            "from": "TESLA_001",
            "to": "BYD_001",
            "edgeType": "Compete",
            "properties": {
                "competeID": "COMP_003",
                "competeLevel": "상",
                "competeDescription": "중국 신에너지차 시장에서 경쟁. 비야디는 자체 개발한 '블레이드 배터리'의 안정성을 내세워 테슬라와 경쟁함."
            }
        },
        {
            "from": "GOV_CN_001",
            "to": "EVT_001",
            "edgeType": "Cause",
            "properties": {
                "causeID": "CAUSE_001",
                "causeDate": "2020-10-09",
                "causeLevel": "직접",
                "causeDescription": "중국 국무원이 '신에너지차 산업 발전 계획안(2021~2035년)'을 통과시킴."
            }
        },
        {
            "from": "GOV_CN_002",
            "to": "EVT_002",
            "edgeType": "Cause",
            "properties": {
                "causeID": "CAUSE_002",
                "causeDate": "2020-04-23",
                "causeLevel": "직접",
                "causeDescription": "중국 재정부가 공업정보화부와 함께 신에너지차 보조금 연장 방안을 발표함."
            }
        },
        {
            "from": "GOV_CN_003",
            "to": "EVT_002",
            "edgeType": "Cause",
            "properties": {
                "causeID": "CAUSE_003",
                "causeDate": "2020-04-23",
                "causeLevel": "직접",
                "causeDescription": "중국 공업정보화부가 재정부와 함께 신에너지차 보조금 연장 방안을 발표함."
            }
        },
        {
            "from": "EVT_002",
            "to": "EVT_004",
            "edgeType": "Facilitate",
            "properties": {
                "facilitateRiskID": "FAC_EVT_001",
                "facilitateRiskLevel": "상",
                "facilitateRiskDescription": "정부의 보조금 연장 정책이 신에너지차 수요를 직접적으로 자극하여 하반기 시장 회복세를 이끌어냄."
            }
        },
        {
            "from": "EVT_002",
            "to": "EVT_003",
            "edgeType": "Mitigate",
            "properties": {
                "mitigateRiskID": "MIT_EVT_001",
                "mitigateRiskLevel": "중",
                "mitigateRiskDescription": "신에너지차 보조금 연장 정책이 코로나19로 위축되었던 시장의 판매량 감소 영향을 완화하고 회복을 도움."
            }
        },
        {
            "from": "EVT_001",
            "to": "RSK_001",
            "edgeType": "Facilitate",
            "properties": {
                "facilitateRiskID": "FAC_RSK_001",
                "facilitateRiskLevel": "상",
                "facilitateRiskDescription": "'신에너지차 산업 발전 계획안'이 제시한 높은 성장 목표(2025년 25% 비중)가 시장 확대를 유도하며, 결과적으로 국내외 자동차 업체들의 경쟁을 심화시킴."
            }
        },
        {
            "from": "EVT_002",
            "to": "RSK_002",
            "edgeType": "Mitigate",
            "properties": {
                "mitigateRiskID": "MIT_RSK_001",
                "mitigateRiskLevel": "상",
                "mitigateRiskDescription": "보조금 지급을 2022년까지 연장하는 정책이 발표됨에 따라, 보조금 축소 및 폐지로 인한 단기적 판매량 급감 리스크가 완화됨."
            }
        },
        {
            "from": "RSK_001",
            "to": "KR_Auto_001",
            "edgeType": "Damage",
            "properties": {
                "companyDamageID": "DMG_001",
                "companyDamageLevel": "잠재적 위협",
                "companyDamageDescription": "테슬라 및 중국 현지 기업들의 공세로 심화된 중국 시장 경쟁은 한국 자동차 기업들에게 시장 점유율 하락 등의 잠재적 손해를 유발할 수 있어, 경쟁력 강화 대책이 필요한 상황임."
            }
        }
    ]
};

// 색상 팔레트 - 노드 타입별 색상
const nodeColor = d3.scaleOrdinal()
    .domain(['Company', 'Event', 'Risk', 'Person'])
    .range(['#4CAF50', '#2196F3', '#FF5722', '#9C27B0']);

// 엣지 타입별 색상
const edgeColor = d3.scaleOrdinal()
    .domain(['Compete', 'Cause', 'Facilitate', 'Mitigate', 'Damage', 'Transact', 'Collaborate', 'Employ', 'Linked', 'Profit'])
    .range(['#FF9800', '#9C27B0', '#00BCD4', '#4CAF50', '#F44336', '#607D8B', '#795548', '#FFC107', '#E91E63', '#4CAF50']);

// 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializeVisualization();
    setupEventListeners();
    setupFilterListeners();
});

function initializeVisualization() {
    const container = document.getElementById('visualization');
    const width = container.clientWidth - 40;
    const height = 600;

    // SVG 생성
    svg = d3.select('#visualization')
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .style('border', '1px solid #ddd')
        .style('border-radius', '8px');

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
    tooltip = d3.select('#tooltip');

    // 초기 시각화 (샘플 데이터로)
    visualizeData(sampleData);
}

function setupEventListeners() {
    // 파일 업로드 이벤트
    document.getElementById('jsonFile').addEventListener('change', function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const data = JSON.parse(e.target.result);
                    currentData = data;
                    visualizeData(data);
                } catch (error) {
                    alert('JSON 파일 형식이 올바르지 않습니다.');
                    console.error('JSON 파싱 오류:', error);
                }
            };
            reader.readAsText(file);
        }
    });
    
    // 드로워 토글 이벤트
    document.getElementById('leftDrawerToggle').addEventListener('click', function() {
        toggleLeftDrawer();
    });
    
    document.getElementById('rightDrawerToggle').addEventListener('click', function() {
        toggleRightDrawer();
    });
    
    // 화면 크기 변경 시 드로워 상태 조정
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeLeftDrawer();
            closeRightDrawer();
        }
    });
}

function setupFilterListeners() {
    // 노드 타입 필터 이벤트
    document.getElementById('filter-company').addEventListener('change', updateFilters);
    document.getElementById('filter-event').addEventListener('change', updateFilters);
    document.getElementById('filter-risk').addEventListener('change', updateFilters);
    document.getElementById('filter-person').addEventListener('change', updateFilters);
    
    // 엣지 타입 필터 이벤트
    document.getElementById('filter-compete').addEventListener('change', updateFilters);
    document.getElementById('filter-cause').addEventListener('change', updateFilters);
    document.getElementById('filter-facilitate').addEventListener('change', updateFilters);
    document.getElementById('filter-mitigate').addEventListener('change', updateFilters);
    document.getElementById('filter-damage').addEventListener('change', updateFilters);
    document.getElementById('filter-transact').addEventListener('change', updateFilters);
    document.getElementById('filter-collaborate').addEventListener('change', updateFilters);
    document.getElementById('filter-employ').addEventListener('change', updateFilters);
    document.getElementById('filter-linked').addEventListener('change', updateFilters);
    document.getElementById('filter-profit').addEventListener('change', updateFilters);
}

function updateFilters() {
    if (!currentData) return;
    
    // 현재 필터 상태 가져오기
    const nodeFilters = {
        Company: document.getElementById('filter-company').checked,
        Event: document.getElementById('filter-event').checked,
        Risk: document.getElementById('filter-risk').checked,
        Person: document.getElementById('filter-person').checked
    };
    
    const edgeFilters = {
        Compete: document.getElementById('filter-compete').checked,
        Cause: document.getElementById('filter-cause').checked,
        Facilitate: document.getElementById('filter-facilitate').checked,
        Mitigate: document.getElementById('filter-mitigate').checked,
        Damage: document.getElementById('filter-damage').checked,
        Transact: document.getElementById('filter-transact').checked,
        Collaborate: document.getElementById('filter-collaborate').checked,
        Employ: document.getElementById('filter-employ').checked,
        Linked: document.getElementById('filter-linked').checked,
        Profit: document.getElementById('filter-profit').checked
    };
    
    // 노드 필터링
    filteredNodes = currentData.nodes.filter(node => {
        if (node.type === 'Company') return nodeFilters.Company;
        if (node.type === 'Event') return nodeFilters.Event;
        if (node.type === 'Risk') return nodeFilters.Risk;
        if (node.type === 'Person') return nodeFilters.Person;
        return true;
    });
    
    // 엣지 필터링 (시작/도착 노드가 모두 표시되는 경우만)
    const visibleNodeIds = new Set(filteredNodes.map(n => {
        if (n.type === 'Company') return n.companyID;
        if (n.type === 'Event') return n.eventID;
        if (n.type === 'Risk') return n.riskID;
        if (n.type === 'Person') return n.personID;
        return n.id;
    }));
    
    filteredEdges = currentData.edges.filter(edge => {
        // 엣지 타입 필터 확인
        if (!edgeFilters[edge.edgeType]) return false;
        
        // 시작/도착 노드가 모두 표시되는지 확인
        return visibleNodeIds.has(edge.from) && visibleNodeIds.has(edge.to);
    });
    
    // 시각화 업데이트
    visualizeData({ nodes: filteredNodes, edges: filteredEdges });
}

function loadSampleData() {
    currentData = sampleData;
    visualizeData(sampleData);
}

function visualizeData(data) {
    // 기존 시각화 제거
    g.selectAll('*').remove();

    // 데이터 검증
    if (!data.nodes || !data.edges) {
        alert('JSON 데이터는 nodes와 edges 배열을 포함해야 합니다.');
        return;
    }

    // 노드 데이터 변환 및 ID 매핑 생성
    const nodes = data.nodes.map(d => {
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
            value = 20; // Risk 노드는 더 크게
        } else if (d.type === 'Person') {
            id = d.personID;
            name = d.personName;
            type = 'Person';
            value = 12; // Person 노드는 작게
        }
        
        return {
            ...d,
            id: id,
            name: name,
            type: type,
            value: value
        };
    });

    // 엣지 데이터 변환 및 중복 처리
    const edgeMap = new Map();
    const edges = data.edges.map((d, index) => {
        const key = `${d.from}-${d.to}`;
        const reverseKey = `${d.to}-${d.from}`;
        
        let curveOffset = 0;
        if (edgeMap.has(key)) {
            curveOffset = edgeMap.get(key).length;
            edgeMap.get(key).push(index);
        } else if (edgeMap.has(reverseKey)) {
            curveOffset = edgeMap.get(reverseKey).length;
            edgeMap.get(reverseKey).push(index);
        } else {
            edgeMap.set(key, [index]);
        }
        
        return {
            source: d.from,
            target: d.to,
            edgeType: d.edgeType,
            properties: d.properties,
            curveOffset: curveOffset,
            index: index
        };
    });

    // 시뮬레이션 설정
    simulation = d3.forceSimulation(nodes)
        .force('link', d3.forceLink(edges).id(d => d.id).distance(180))
        .force('charge', d3.forceManyBody().strength(-200))
        .force('center', d3.forceCenter(svg.node().clientWidth / 2, svg.node().clientHeight / 2))
        .force('collision', d3.forceCollide().radius(50));

    // 곡선 생성 함수
    const curveFunction = d3.line()
        .curve(d3.curveBasis);

    // 곡선 경로 계산 함수
    function calculateCurvePath(d) {
        const dx = d.target.x - d.source.x;
        const dy = d.target.y - d.source.y;
        const dr = Math.sqrt(dx * dx + dy * dy);
        
        // 노드 반지름 계산 (1.5배 적용)
        const sourceRadius = (Math.sqrt(d.source.value) * 2 + 8) * 1.5;
        const targetRadius = (Math.sqrt(d.target.value) * 2 + 8) * 1.5;
        
        // 화살표가 노드에 가려지지 않도록 엣지 끝점 조정
        const sourceX = d.source.x + (dx / dr) * sourceRadius;
        const sourceY = d.source.y + (dy / dr) * sourceRadius;
        const targetX = d.target.x - (dx / dr) * targetRadius;
        const targetY = d.target.y - (dy / dr) * targetRadius;
        
        // 중복 엣지인 경우 곡선으로 처리
        if (d.curveOffset > 0) {
            const offset = 20 + (d.curveOffset * 15);
            const midX = (sourceX + targetX) / 2;
            const midY = (sourceY + targetY) / 2;
            
            // 수직 방향으로 오프셋
            const perpX = -dy / dr * offset;
            const perpY = dx / dr * offset;
            
            return `M${sourceX},${sourceY} Q${midX + perpX},${midY + perpY} ${targetX},${targetY}`;
        } else {
            // 단일 엣지는 직선
            return `M${sourceX},${sourceY} L${targetX},${targetY}`;
        }
    }

    // 엣지 그리기 (곡선)
    const edge = g.append('g')
        .selectAll('path')
        .data(edges)
        .enter().append('path')
        .attr('class', d => `link edge-${d.edgeType.toLowerCase()}`)
        .attr('data-index', d => d.index)
        .style('stroke-width', 2)
        .style('stroke-opacity', 0.7)
        .style('fill', 'none')
        .attr('marker-end', d => `url(#arrow-${d.edgeType.toLowerCase()})`);

    // 엣지 라벨 그리기
    const edgeLabel = g.append('g')
        .selectAll('text')
        .data(edges)
        .enter().append('text')
        .attr('class', 'edge-label')
        .attr('data-index', d => d.index)
        .style('font-size', '10px')
        .style('font-weight', 'bold')
        .style('fill', '#333')
        .style('text-anchor', 'middle')
        .style('pointer-events', 'auto')
        .style('cursor', 'pointer')
        .text(d => d.edgeType);

    // 화살표 마커 정의
    svg.append('defs').selectAll('marker')
        .data(['compete', 'cause', 'facilitate', 'mitigate', 'damage', 'transact', 'collaborate', 'employ', 'linked', 'profit'])
        .enter().append('marker')
        .attr('id', d => `arrow-${d}`)
        .attr('viewBox', '0 -5 10 10')
        .attr('refX', 8)
        .attr('refY', 0)
        .attr('markerWidth', 8)
        .attr('markerHeight', 8)
        .attr('orient', 'auto')
        .append('path')
        .attr('d', 'M0,-5L10,0L0,5')
        .attr('fill', d => edgeColor(d.charAt(0).toUpperCase() + d.slice(1)));

    // 노드 그리기
    const node = g.append('g')
        .selectAll('circle')
        .data(nodes)
        .enter().append('circle')
        .attr('class', d => `node node-type-${d.type.toLowerCase()}`)
        .attr('r', d => (Math.sqrt(d.value) * 2 + 8) * 1.5)
        .style('stroke', '#fff')
        .style('stroke-width', 3)
        .call(drag(simulation));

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
        .text(d => d.name);

    // 노드 클릭 이벤트
    node.on('click', function(event, d) {
        showNodeProperties(d);
    });

    // 엣지 클릭 이벤트
    edge.on('click', function(event, d) {
        showEdgeProperties(d);
    });

    // 엣지 라벨 클릭 이벤트
    edgeLabel.on('click', function(event, d) {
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

    edgeLabel.on('mouseover', function(event, d) {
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
        // 엣지 경로 업데이트
        edge.attr('d', calculateCurvePath);

        // 엣지 라벨 위치 업데이트
        edgeLabel.each(function(d) {
            const path = d3.select(this.parentNode.parentNode).select(`path[data-index="${d.index}"]`);
            const pathNode = path.node();
            
            if (pathNode) {
                const pathLength = pathNode.getTotalLength();
                const midPoint = pathNode.getPointAtLength(pathLength / 2);
                
                // 곡선 오프셋 적용
                if (d.curveOffset > 0) {
                    const dx = d.target.x - d.source.x;
                    const dy = d.target.y - d.source.y;
                    const dr = Math.sqrt(dx * dx + dy * dy);
                    const offset = 20 + (d.curveOffset * 15);
                    const perpX = -dy / dr * offset;
                    const perpY = dx / dr * offset;
                    
                    d3.select(this)
                        .attr('x', midPoint.x + perpX)
                        .attr('y', midPoint.y + perpY);
                } else {
                    d3.select(this)
                        .attr('x', midPoint.x)
                        .attr('y', midPoint.y);
                }
            }
        });

        // 노드 위치 업데이트
        node
            .attr('cx', d => d.x)
            .attr('cy', d => d.y);

        // 노드 라벨 위치 업데이트
        label
            .attr('x', d => d.x)
            .attr('y', d => d.y);
    });
}

// 드래그 기능
function drag(simulation) {
    function dragstarted(event, d) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
    }

    function dragged(event, d) {
        d.fx = event.x;
        d.fy = event.y;
    }

    function dragended(event, d) {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
    }

    return d3.drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended);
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
                <div class="property-label">설명</div>
                <div class="property-value">${node.eventDescription}</div>
            </div>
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
    } else if (node.type === 'Risk') {
        html += `
            <div class="property-item">
                <div class="property-label">설명</div>
                <div class="property-value">${node.riskDescription}</div>
            </div>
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

// 드로워 제어 함수들
function toggleLeftDrawer() {
    const leftPanel = document.getElementById('leftPanel');
    leftPanel.classList.toggle('open');
}

function closeLeftDrawer() {
    const leftPanel = document.getElementById('leftPanel');
    leftPanel.classList.remove('open');
}

function toggleRightDrawer() {
    const propertiesPanel = document.getElementById('propertiesPanel');
    propertiesPanel.classList.toggle('open');
    if (propertiesPanel.classList.contains('open')) {
        propertiesPanel.style.display = 'block';
    }
}

// 속성 패널 닫기 함수
function closePropertiesPanel() {
    const propertiesPanel = document.getElementById('propertiesPanel');
    propertiesPanel.style.display = 'none';
    propertiesPanel.classList.remove('open');
}

// 창 크기 변경 시 반응형 처리
window.addEventListener('resize', function() {
    const container = document.getElementById('visualization');
    const width = container.clientWidth - 40;
    const height = 600;
    
    svg.attr('width', width);
    
    if (simulation) {
        simulation.force('center', d3.forceCenter(width / 2, height / 2));
        simulation.alpha(1).restart();
    }
}); 