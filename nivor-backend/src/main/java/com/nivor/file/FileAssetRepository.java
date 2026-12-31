package com.nivor.file;

import java.util.ArrayList;
import java.util.Locale;
import java.util.Optional;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface FileAssetRepository extends JpaRepository<FileAsset, Long>, JpaSpecificationExecutor<FileAsset> {
    default Page<FileAsset> searchOwned(long userId, String query, String category, Long projectId, Pageable pageable) {
        Specification<FileAsset> filters = (root, criteria, builder) -> {
            var predicates = new ArrayList<Predicate>();
            predicates.add(builder.equal(root.get("user").get("id"), userId));
            if (query != null && !query.isBlank()) {
                predicates.add(builder.like(builder.lower(root.get("originalName")), "%" + query.toLowerCase(Locale.ROOT) + "%"));
            }
            if (category != null && !category.isBlank()) {
                predicates.add(builder.equal(builder.lower(root.get("category")), category.toLowerCase(Locale.ROOT)));
            }
            if (projectId != null) {
                predicates.add(builder.equal(root.get("project").get("id"), projectId));
            }
            return builder.and(predicates.toArray(Predicate[]::new));
        };
        Pageable ordered = pageable.getSort().isUnsorted() && pageable.isPaged()
                ? PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(), Sort.by(Sort.Direction.DESC, "createdAt"))
                : pageable;
        return findAll(filters, ordered);
    }

    Optional<FileAsset> findByIdAndUser_Id(Long id, Long userId);

    @Modifying
    @Query("update FileAsset f set f.project = null where f.project.id = :projectId and f.user.id = :userId")
    int clearProjectForUser(@Param("projectId") Long projectId, @Param("userId") Long userId);
}
