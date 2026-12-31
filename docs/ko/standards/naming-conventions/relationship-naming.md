# 관계 명명

관계 이름은 연결되는 엔터티와 관계의 성격을 명확하게 나타내야 합니다.

## 기준

- 외래 키 컬럼은 참조하는 엔터티 이름을 사용합니다. 예: department_id, product_id.
- 다대다 관계에는 member_role, role_permission처럼 양쪽 엔터티를 나타내는 연결 테이블을 사용합니다.
- 같은 관계 이름이 서로 다른 맥락에서 충돌할 수 있다면 project_member, training_participant처럼 도메인 접두사를 추가합니다.
- 관계 이름과 엔터티 이름을 혼동하지 않습니다.
- 하나의 엔터티가 서로 다른 역할로 여러 번 연결될 수 있다면 역할 또는 순서를 나타내는 속성을 추가합니다.

## 예시

| 관계 | 권장 테이블 |
|---|---|
| 회원 ↔ 역할 | member_role |
| 역할 ↔ 권한 | role_permission |
| 프로젝트 ↔ 회원 | project_member |
| 교육 ↔ 참가자 | training_participant |
| 제품 ↔ 구성 제품 | product_component |

관계 자체에 속성이 있다면 assigned_at, started_at, ended_at, quantity, display_order 등을 관계 테이블에 저장할 수 있습니다.
