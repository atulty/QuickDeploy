package quickdeploy.api;

import quickdeploy.model.DeployRequest;
import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api")
public class DeployController {

    private final Map<String, String> deployments = new ConcurrentHashMap<>();

    @PostMapping("/deploy")
    public Map<String, Object> deploy(@RequestBody DeployRequest req) {
        String key = req.getServiceName() == null ? "unknown" : req.getServiceName();
        String ver = req.getVersion() == null ? "latest" : req.getVersion();
        deployments.put(key, ver);
        return Map.of(
                "service", key,
                "version", ver,
                "status", "deployed",
                "timestamp", Instant.now().toString()
        );
    }

    @GetMapping("/status")
    public Map<String, Object> status() {
        return Map.of("deployments", deployments, "count", deployments.size());
    }
}
